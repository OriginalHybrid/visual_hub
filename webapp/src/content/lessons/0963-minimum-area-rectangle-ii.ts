import type { Lesson } from "../../lib/types";

export const minimumAreaRectangleII: Lesson = {
  question: 963,
  statement:
    "Given an array `points` where `points[i] = [xi, yi]`, return the minimum area of any rectangle formed by four of these points, with sides not necessarily parallel to the x- and y-axes. If no rectangle exists, return `0`. Answers within `10⁻⁵` of the actual answer are accepted.",
  example: {
    input: "points = [[0,0],[1,0],[1,1],[0,1]]",
    output: "1.0",
    explanation: "The four points are the corners of a unit square - the only rectangle - with area 1.0.",
  },
  tags: ["Array", "Math", "Geometry", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Try every 4 points",
      tagline: "For each set of 4 points, try all 3 ways to split it into diagonals and keep the best rectangle.",
      time: "O(n⁴)",
      space: "O(1)",
      pseudocode: [
        "best = ∞",
        "for every 4 points, for every way to pair them as diagonals:",
        "    if the two segments share a midpoint and have equal length:",
        "        area = |d1 × d2| / 2",
        "        best = min(best, area)",
        "return 0.0 if best == ∞ else best",
      ],
      code: `from itertools import combinations

def min_area_free_rect(points):
    best = float("inf")
    for p, q, r, s in combinations(points, 4):
        for (a, b), (c, d) in [((p, q), (r, s)), ((p, r), (q, s)), ((p, s), (q, r))]:
            if a[0] + b[0] == c[0] + d[0] and a[1] + b[1] == c[1] + d[1]:
                d1 = (b[0] - a[0], b[1] - a[1])
                d2 = (d[0] - c[0], d[1] - c[1])
                if d1[0] ** 2 + d1[1] ** 2 == d2[0] ** 2 + d2[1] ** 2:
                    best = min(best, abs(d1[0] * d2[1] - d1[1] * d2[0]) / 2)
    return 0.0 if best == float("inf") else best`,
      steps: [
        {
          title: "One quadruple to test",
          body:
            "Only 4 points - so exactly one 4-point set. `best` starts at ∞.\n\nFor each set we try all three ways to split it into two pairs; each split is a guess at the two **diagonals** of a rectangle.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "columns = x · top row y = 1 · bottom row y = 0",
            },
            {
              kind: "vars",
              items: [
                { name: "quadruples", value: "1" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Split 1: compute both midpoints",
          body:
            "First split: `(p, q)` and `(r, s)` → `(0,0)-(1,0)` and `(1,1)-(0,1)`. A rectangle's diagonals bisect each other, so first compute each midpoint: `p+q = (1,0)` → `(0.5, 0)`, and `r+s = (1,2)` → `(0.5, 1)`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,0": "active", "1,1": "active", "0,1": "compare", "0,0": "compare" },
              caption: "p, q active · r, s compare",
            },
            {
              kind: "vars",
              items: [
                { name: "mid(p, q)", value: "(0.5, 0)" },
                { name: "mid(r, s)", value: "(0.5, 1)" },
              ],
            },
          ],
        },
        {
          title: "Midpoints differ → next split",
          body:
            "`(0.5, 0)` ≠ `(0.5, 1)`, so these two segments cannot be the diagonals of one rectangle - no shared center. Try the second split: `(p, r)` and `(q, s)`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,0": "muted", "1,1": "muted", "0,1": "muted", "0,0": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "mid(p, q)", value: "(0.5, 0)", state: "muted" },
                { name: "mid(r, s)", value: "(0.5, 1)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Split 2: midpoints match",
          body:
            "`(p, r) = (0,0)-(1,1)` and `(q, s) = (1,0)-(0,1)`. Midpoints: `(1,1)/2 = (0.5, 0.5)` for both - equal!\n\nA shared midpoint makes the four points a parallelogram. One check left: are the diagonals equally long?",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,1": "compare", "0,0": "compare", "1,0": "active", "0,1": "active" },
              caption: "p, r active · q, s compare",
            },
            {
              kind: "vars",
              items: [
                { name: "mid(p, r)", value: "(0.5, 0.5)" },
                { name: "mid(q, s)", value: "(0.5, 0.5)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Lengths: 2 = 2",
          body:
            "`d1 = r - p = (1, 1)` → `1² + 1² = 2`. `d2 = s - q = (-1, 1)` → `(-1)² + 1² = 2`. Equal lengths plus equal midpoints: the diagonals of a rectangle.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,1": "compare", "0,0": "compare", "1,0": "active", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "d1", value: "(1, 1)" },
                { name: "|d1|²", value: "2" },
                { name: "d2", value: "(-1, 1)" },
                { name: "|d2|²", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cross product: 1·1 − 1·(−1)",
          body:
            "The area of any quadrilateral is half the cross product of its diagonals, so compute it first: `d1.x·d2.y - d1.y·d2.x = 1·1 - 1·(-1) = 2`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "1·1",
              op: "−",
              right: "1·(−1)",
              result: "2",
            },
          ],
        },
        {
          title: "Area = 2 / 2 = 1.0",
          body:
            "`|2| / 2 = 1.0`, so `best` becomes 1.0. The third split, `(p, s)` and `(q, r)`, has midpoints `(0, 0.5)` and `(1, 0.5)` - different, so it finds nothing.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "/",
              right: "2",
              result: "1.0",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "1.0", state: "found" }] },
          ],
        },
        {
          title: "Return the best area",
          body:
            "The loop ends with `best = 1.0`. If no split had produced a rectangle, `best` would still be ∞ and the function would return `0.0`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "0,0": "found", "1,0": "found", "0,1": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "1.0", sub: "unit square" },
          ],
        },
      ],
    },
    {
      id: "group-by-vector",
      name: "Group segments by vector",
      tagline: "Two equal parallel segments form a rectangle exactly when their midpoints are offset perpendicularly.",
      time: "O(n²) expected",
      space: "O(n²)",
      pseudocode: [
        "sort points",
        "groups = {}                      # vector -> midpoints",
        "for every pair (p, q):",
        "    groups[p - q].append(midpoint(p, q))",
        "best = ∞",
        "for vector A, midpoints in groups:",
        "    for every two midpoints m1, m2:",
        "        offset = m1 - m2",
        "        if A · offset == 0:          # perpendicular",
        "            best = min(best, |A| * |offset|)",
        "return 0.0 if best == ∞ else best",
      ],
      code: `from collections import defaultdict
from itertools import combinations
import math

def min_area_free_rect(points):
    points = sorted(points)
    groups = defaultdict(list)        # vector p - q -> midpoints
    for p, q in combinations(points, 2):
        vec = (p[0] - q[0], p[1] - q[1])
        mid = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
        groups[vec].append(mid)
    best = float("inf")
    for (ax, ay), mids in groups.items():
        for m1, m2 in combinations(mids, 2):
            dx, dy = m1[0] - m2[0], m1[1] - m2[1]
            if ax * dx + ay * dy == 0:    # vector ⊥ midpoint offset
                best = min(best, math.hypot(ax, ay) * math.hypot(dx, dy))
    return 0.0 if best == float("inf") else best`,
      steps: [
        {
          title: "Sort, then group segments",
          body:
            "Sorting makes every pair produce the same directed vector `p - q`, so equal segments always land in the same group.\n\nWhy it works: two equal parallel segments `A` with midpoints `m1, m2` have endpoints forming a parallelogram with sides `A` and `m2 - m1`. It is a rectangle exactly when those are perpendicular, and its area is `|A| · |m2 - m1|`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "sorted points",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              caption: "sorted order: (0,0), (0,1), (1,0), (1,1)",
            },
            { kind: "hash", label: "groups", entries: [], emptyHint: "no segments yet" },
          ],
        },
        {
          title: "Pair 1: vector (0,−1)",
          body:
            "`(0,0)-(0,1)`: the vector is `p - q = (0,-1)` and the midpoint is `(0, 0.5)`. The group is new, so just store it.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "sorted points",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,0": "active", "0,0": "compare" },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [{ key: "(0,-1)", value: "mid (0, 0.5)", state: "new" }],
            },
          ],
        },
        {
          title: "Pair 2: vector (−1,0)",
          body:
            "`(0,0)-(1,0)`: vector `(-1,0)`, midpoint `(0.5, 0)`. Another new group.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "sorted points",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,0": "active", "1,1": "compare" },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "(0,-1)", value: "mid (0, 0.5)" },
                { key: "(-1,0)", value: "mid (0.5, 0)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pairs 3 and 4: same midpoint, different vectors",
          body:
            "`(0,0)-(1,1)` gives vector `(-1,-1)`, midpoint `(0.5, 0.5)`. `(0,1)-(1,0)` gives `(-1,1)`, also midpoint `(0.5, 0.5)`.\n\nSame centre, but the vectors differ - so they land in **separate** groups. Grouping is by vector first.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "sorted points",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,0": "active", "0,1": "compare", "0,0": "visited", "1,1": "visited" },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "(0,-1)", value: "mid (0, 0.5)" },
                { key: "(-1,0)", value: "mid (0.5, 0)" },
                { key: "(-1,-1)", value: "mid (0.5, 0.5)", state: "new" },
                { key: "(-1,1)", value: "mid (0.5, 0.5)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair 5: vector (−1,0) again!",
          body:
            "`(0,1)-(1,1)` gives vector `(-1,0)` - the group from pair 2 already exists, holding midpoint `(0.5, 0)`. The new midpoint is `(0.5, 1)`.\n\nCompute the offset between the midpoints: `(0.5, 0) - (0.5, 1) = (0, -1)`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "sorted points",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "0,0": "compare", "1,0": "compare", "0,1": "active", "1,1": "active" },
              caption: "new segment (0,1)-(1,1) · stored segment (0,0)-(1,0)",
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "(0,-1)", value: "mid (0, 0.5)" },
                { key: "(-1,0)", value: "mids (0.5, 0), (0.5, 1)", state: "found" },
                { key: "(-1,-1)", value: "mid (0.5, 0.5)" },
                { key: "(-1,1)", value: "mid (0.5, 0.5)" },
              ],
            },
            { kind: "vars", items: [{ name: "offset", value: "(0, -1)", state: "active" }] },
          ],
        },
        {
          title: "Dot product: (−1)·0 + 0·(−1) = 0",
          body:
            "Is `A = (-1, 0)` perpendicular to the offset `(0, -1)`? A dot product of zero means yes: `(-1)·0 + 0·(-1) = 0`.\n\nSo the four endpoints really do form a rectangle.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "(−1)·0",
              op: "+",
              right: "0·(−1)",
              result: "0",
              verdict: "match",
              verdictText: "= 0 → perpendicular",
            },
            {
              kind: "matrix",
              label: "sorted points",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "0,0": "found", "1,1": "found", "1,0": "found", "0,1": "found" },
            },
          ],
        },
        {
          title: "Area = |A| · |offset| = 1 · 1",
          body:
            "`|A| = 1` and `|offset| = 1`, so the area is `1 · 1 = 1.0` - the rectangle is the unit square. `best` becomes 1.0.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "area = |A| · |offset|",
              left: "1",
              op: "·",
              right: "1",
              result: "1.0",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "1.0", state: "found" }] },
          ],
        },
        {
          title: "Pair 6 confirms it",
          body:
            "`(1,0)-(1,1)` gives vector `(0,-1)`, joining the first group. Its midpoint offset `(0, 0.5) - (1, 0.5) = (-1, 0)` is again perpendicular to `(0,-1)`, with area `1 · 1 = 1.0`.\n\nNo smaller rectangle exists, so the answer stays 1.0.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "(0,-1)", value: "mids (0, 0.5), (1, 0.5)", state: "found" },
                { key: "(-1,0)", value: "mids (0.5, 0), (0.5, 1)" },
                { key: "(-1,-1)", value: "mid (0.5, 0.5)" },
                { key: "(-1,1)", value: "mid (0.5, 0.5)" },
              ],
            },
            {
              kind: "calc",
              left: "0·(−1)",
              op: "+",
              right: "(−1)·0",
              result: "0",
              verdict: "match",
              verdictText: "= 0 → perpendicular, area 1.0",
            },
            { kind: "vars", items: [{ name: "best", value: "1.0" }] },
          ],
        },
        {
          title: "Return best = 1.0",
          body:
            "Every pair has been grouped and every group compared. The minimum area found is 1.0 - returned as a float.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "0,0": "found", "1,0": "found", "0,1": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "1.0", sub: "unit square · O(n²) expected" },
          ],
        },
      ],
    },
    {
      id: "group-by-center-radius",
      name: "Group by center + radius",
      tagline: "Equal diagonals that share a midpoint are exactly the diagonals of a rectangle - key them and compare.",
      time: "O(n²) expected",
      space: "O(n²)",
      pseudocode: [
        "groups = {}                  # (midpoint, d²) -> diagonal vectors",
        "best = ∞",
        "for every pair (p, q):",
        "    mid = midpoint(p, q)",
        "    vec = q - p",
        "    key = (mid, |vec|²)",
        "    for u in groups[key]:",
        "        best = min(best, |u × vec| / 2)",
        "    groups[key].append(vec)",
        "return 0.0 if best == ∞ else best",
      ],
      code: `from collections import defaultdict
from itertools import combinations

def min_area_free_rect(points):
    groups = defaultdict(list)    # (midpoint, d²) -> diagonal vectors
    best = float("inf")
    for p, q in combinations(points, 2):
        mid = ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
        vec = (q[0] - p[0], q[1] - p[1])
        key = (mid, vec[0] ** 2 + vec[1] ** 2)
        for u in groups[key]:
            best = min(best, abs(u[0] * vec[1] - u[1] * vec[0]) / 2)
        groups[key].append(vec)
    return 0.0 if best == float("inf") else best`,
      steps: [
        {
          title: "Same center, same radius → rectangle",
          body:
            "Treat every pair of points as a candidate diagonal. Two diagonals that share a midpoint bisect each other → parallelogram. If they are also equally long → rectangle.\n\nSo key each segment by `(midpoint, d²)`. First pair `(0,0)-(1,0)`: midpoint `(0.5, 0)`, vector `(1,0)`, `d² = 1` - a new group.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,0": "active", "1,1": "compare" },
              caption: "columns = x · top row y = 1 · bottom row y = 0",
            },
            {
              kind: "hash",
              label: "groups: key → diagonal vectors",
              entries: [{ key: "mid (0.5, 0) · d²=1", value: "vec (1, 0)", state: "new" }],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Pair 2: d² = 2",
          body:
            "`(0,0)-(1,1)`: midpoint `(0.5, 0.5)`, vector `(1,1)`, and `1² + 1² = 2`. New key - store it.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,0": "active", "0,1": "compare" },
            },
            {
              kind: "hash",
              label: "groups: key → diagonal vectors",
              entries: [
                { key: "mid (0.5, 0) · d²=1", value: "vec (1, 0)" },
                { key: "mid (0.5, 0.5) · d²=2", value: "vec (1, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair 3: a horizontal side",
          body:
            "`(0,0)-(0,1)`: midpoint `(0, 0.5)`, vector `(0,1)`, `d² = 1`. Another new key.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,0": "active", "0,0": "compare" },
            },
            {
              kind: "hash",
              label: "groups: key → diagonal vectors",
              entries: [
                { key: "mid (0.5, 0) · d²=1", value: "vec (1, 0)" },
                { key: "mid (0.5, 0.5) · d²=2", value: "vec (1, 1)" },
                { key: "mid (0, 0.5) · d²=1", value: "vec (0, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair 4: same d², different center",
          body:
            "`(1,0)-(1,1)`: midpoint `(1, 0.5)`, vector `(0,1)`, `d² = 1`. The length matches pair 3 - but the midpoint does not, so it is a **different key** and no rectangle is formed yet.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,1": "active", "0,1": "compare" },
            },
            {
              kind: "hash",
              label: "groups: key → diagonal vectors",
              entries: [
                { key: "mid (0.5, 0) · d²=1", value: "vec (1, 0)" },
                { key: "mid (0.5, 0.5) · d²=2", value: "vec (1, 1)" },
                { key: "mid (0, 0.5) · d²=1", value: "vec (0, 1)" },
                { key: "mid (1, 0.5) · d²=1", value: "vec (0, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pair 5: key already exists",
          body:
            "`(1,0)-(0,1)`: midpoint `(0.5, 0.5)`, vector `(-1, 1)`, `d² = 2`. That key is already stored, holding vector `(1, 1)`.\n\nTwo equal-length diagonals through one centre - this is a rectangle. Now measure it.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "1,1": "active", "0,0": "active", "1,0": "compare", "0,1": "compare" },
              caption: "new diagonal (1,0)-(0,1) · stored diagonal (0,0)-(1,1)",
            },
            {
              kind: "hash",
              label: "groups: key → diagonal vectors",
              entries: [
                { key: "mid (0.5, 0) · d²=1", value: "vec (1, 0)" },
                { key: "mid (0.5, 0.5) · d²=2", value: "vec (1, 1), (-1, 1)", state: "found" },
                { key: "mid (0, 0.5) · d²=1", value: "vec (0, 1)" },
                { key: "mid (1, 0.5) · d²=1", value: "vec (0, 1)" },
              ],
            },
          ],
        },
        {
          title: "Cross product: 1·1 − 1·(−1)",
          body:
            "For equal-length diagonals `u` and `v`, the rectangle area is `|u × v| / 2`. Compute the cross product first: `u.x·v.y - u.y·v.x = 1·1 - 1·(-1) = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1·1", op: "−", right: "1·(−1)", result: "2" },
          ],
        },
        {
          title: "Area = 2 / 2 = 1.0",
          body:
            "`|2| / 2 = 1.0`, so `best` becomes 1.0. The diagonals `(1,1)` and `(-1,1)` are the square's, exactly as expected.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "/",
              right: "2",
              result: "1.0",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "1.0", state: "found" }] },
          ],
        },
        {
          title: "Return best = 1.0",
          body:
            "The last pair `(1,1)-(0,1)` opens one more group, and the loop ends. Every diagonal is stored once and compared with its group-mates - `O(n²)` expected time.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["(0,1)", "(1,1)"],
                ["(0,0)", "(1,0)"],
              ],
              states: { "0,0": "found", "1,0": "found", "0,1": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "1.0", sub: "group by (center, d²) · O(n²) expected" },
          ],
        },
      ],
    },
  ],
};
