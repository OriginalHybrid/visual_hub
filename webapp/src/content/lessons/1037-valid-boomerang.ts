import type { Lesson } from "../../lib/types";

export const validBoomerang: Lesson = {
  question: 1037,
  statement:
    "Given three points `points[i] = [xi, yi]` on a plane, return `true` if they form a boomerang: three **distinct** points that do **not** lie on one straight line.",
  example: {
    input: "points = [[1,1],[2,3],[3,2]]",
    output: "true",
    explanation: "From [1,1] the two slopes are (3−1)/(2−1) = 2 and (2−1)/(3−1) = 1/2 - not equal, so the points are not collinear.",
  },
  tags: ["Math", "Geometry"],
  approaches: [
    {
      id: "slope",
      name: "Distinct points + slope",
      tagline: "Check all points differ, then compare two slopes - guarding against vertical lines.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "unpack p0, p1, p2",
        "if any two points are equal: return False",
        "dx1 = x1 − x0; dx2 = x2 − x0",
        "if dx1 == 0 and dx2 == 0: return False",
        "if dx1 == 0 or dx2 == 0: return True",
        "slope1 = (y1 − y0) / dx1",
        "slope2 = (y2 − y0) / dx2",
        "return slope1 != slope2",
      ],
      code: `def is_boomerang(points):
    (x0, y0), (x1, y1), (x2, y2) = points
    if len({(x0, y0), (x1, y1), (x2, y2)}) < 3:
        return False
    dx1, dx2 = x1 - x0, x2 - x0
    if dx1 == 0 and dx2 == 0:
        return False
    if dx1 == 0 or dx2 == 0:
        return True
    slope1 = (y1 - y0) / dx1
    slope2 = (y2 - y0) / dx2
    return slope1 != slope2`,
      steps: [
        {
          title: "Unpack the three points",
          body:
            "Each point is a pair, so unpacking gives six numbers: `x0, y0 = 1, 1`, `x1, y1 = 2, 3`, `x2, y2 = 3, 2`.\n\nEverything after this is arithmetic on those six values.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "the plane",
              rows: [
                ["·", "·", "P1", "·"],
                ["·", "·", "·", "P2"],
                ["·", "P0", "·", "·"],
                ["·", "·", "·", "·"],
              ],
              states: { "0,2": "active", "1,3": "active", "2,1": "active" },
              caption: "column = x, row = y (the top row is y = 3)",
            },
            {
              kind: "vars",
              label: "unpacked",
              items: [
                { name: "x0, y0", value: "1, 1" },
                { name: "x1, y1", value: "2, 3" },
                { name: "x2, y2", value: "3, 2" },
              ],
            },
          ],
        },
        {
          title: "Compare every pair of points",
          body:
            "A boomerang needs three different points. Drop them into a set: duplicates would collapse it. Here `p0 != p1`, `p0 != p2` and `p1 != p2` are all True, so the set keeps all 3 points.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "pairwise checks",
              items: [
                { name: "p0 == p1", value: "False" },
                { name: "p0 == p2", value: "False" },
                { name: "p1 == p2", value: "False" },
                { name: "set size", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3 < 3? No → guard skipped",
          body:
            "Now the decision: is the set smaller than 3? `3 < 3` is False, so the function does not return early - all three points are distinct and we move on to the slopes.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "calc", label: "the guard", left: "3", op: "<", right: "3", result: "False", verdict: "match", verdictText: "no duplicates - keep going" }],
        },
        {
          title: "Horizontal gaps: 1 and 2",
          body:
            "Slopes are rises over runs, so first the runs from `p0`: `dx1 = 2 − 1 = 1` and `dx2 = 3 − 1 = 2`.\n\nBoth are stored now; the vertical-line guards come next.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "dx1 = x1 − x0", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "dx2 = x2 − x0", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Any dx zero? No",
          body:
            "Division by zero is the trap: a vertical segment has no finite slope. Check both runs: `1 == 0` is False and `2 == 0` is False, so neither guard fires.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Why the guards exist",
            text: "For p0 = (0,0), p1 = (0,1), p2 = (1,1) the run dx1 is 0 - dividing would crash. The two ifs above handle all-vertical (collinear) and one-vertical (not collinear) before any division happens.",
          },
          visual: [
            { kind: "calc", label: "dx1", left: "1", op: "==", right: "0", result: "False" },
            { kind: "calc", label: "dx2", left: "2", op: "==", right: "0", result: "False" },
          ],
        },
        {
          title: "slope1: (3−1)/1 = 2",
          body: "Rise over run from `p0` to `p1`: `(y1 − y0) / dx1 = (3 − 1) / 1 = 2`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [{ kind: "calc", label: "slope1", left: "3 − 1", op: "÷", right: "1", result: "2" }],
        },
        {
          title: "slope2: (2−1)/2 = 0.5",
          body: "Same for `p2`: `(y2 − y0) / dx2 = (2 − 1) / 2 = 0.5`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [{ kind: "calc", label: "slope2", left: "2 − 1", op: "÷", right: "2", result: "0.5" }],
        },
        {
          title: "2 ≠ 0.5 → boomerang",
          body:
            "Equal slopes would mean all three points lie on one line. The slopes differ, so the points bend - return True.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "the decision", left: "2", op: "≠", right: "0.5", result: "True", verdict: "match", verdictText: "not collinear" },
            { kind: "answer", label: "return", value: "true", sub: "three distinct points, two different slopes" },
          ],
        },
      ],
    },
    {
      id: "cross-multiply",
      name: "Cross-multiplied slopes",
      tagline: "Same slope test without division - multiply across, so vertical lines need no special case.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "unpack p0, p1, p2",
        "if any two points are equal: return False",
        "left = (y1 − y0) × (x2 − x0)",
        "right = (y2 − y0) × (x1 − x0)",
        "return left != right",
      ],
      code: `def is_boomerang(points):
    (x0, y0), (x1, y1), (x2, y2) = points
    if len({(x0, y0), (x1, y1), (x2, y2)}) < 3:
        return False
    return (y1 - y0) * (x2 - x0) != (y2 - y0) * (x1 - x0)`,
      steps: [
        {
          title: "Multiply instead of divide",
          body:
            "`slope1 != slope2` means `(y1−y0)/(x1−x0) != (y2−y0)/(x2−x0)`. Multiply both sides by the two runs - the inequality survives - and you get `(y1−y0)(x2−x0) != (y2−y0)(x1−x0)`.\n\nNo division means no zero-run guard: the whole vertical-line branch disappears.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "the plane",
              rows: [
                ["·", "·", "P1", "·"],
                ["·", "·", "·", "P2"],
                ["·", "P0", "·", "·"],
                ["·", "·", "·", "·"],
              ],
              states: { "0,2": "active", "1,3": "active", "2,1": "active" },
              caption: "column = x, row = y (the top row is y = 3)",
            },
          ],
        },
        {
          title: "Still need distinct points",
          body:
            "Cross multiplication does not fix duplicates - `p0 == p1` would make both sides 0. So the set guard stays: the set has 3 points, and `3 < 3` is False.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "set(points)",
              entries: [
                { key: "(1, 1)", value: "p0" },
                { key: "(2, 3)", value: "p1" },
                { key: "(3, 2)", value: "p2" },
              ],
            },
            { kind: "calc", label: "the guard", left: "3", op: "<", right: "3", result: "False" },
          ],
        },
        {
          title: "Left product: 2 × 2 = 4",
          body: "`(y1 − y0) × (x2 − x0) = (3 − 1) × (3 − 1) = 2 × 2 = 4`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [{ kind: "calc", label: "left", left: "3 − 1", op: "×", right: "3 − 1", result: "4" }],
        },
        {
          title: "Right product: 1 × 1 = 1",
          body: "`(y2 − y0) × (x1 − x0) = (2 − 1) × (2 − 1) = 1 × 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "calc", label: "right", left: "2 − 1", op: "×", right: "2 − 1", result: "1" }],
        },
        {
          title: "4 ≠ 1 → boomerang",
          body:
            "The two products differ, which is exactly the slope test `2 != 0.5`. Return True - and we never divided by anything.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "the decision", left: "4", op: "≠", right: "1", result: "True", verdict: "match", verdictText: "not collinear" },
            { kind: "answer", label: "return", value: "true", sub: "no division, no vertical-line guard" },
          ],
        },
      ],
    },
    {
      id: "cross-product",
      name: "Cross product",
      tagline: "One determinant: twice the signed triangle area. Zero means collinear or duplicated.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "unpack p0, p1, p2",
        "v1 = (x1 − x0, y1 − y0)",
        "v2 = (x2 − x0, y2 − y0)",
        "cross = v1.x × v2.y − v2.x × v1.y",
        "return cross != 0",
      ],
      code: `def is_boomerang(points):
    (x0, y0), (x1, y1), (x2, y2) = points
    return (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0) != 0`,
      steps: [
        {
          title: "Two vectors from p0",
          body:
            "Treat `p0` as the origin: `v1 = p1 − p0 = (2−1, 3−1) = (1, 2)` and `v2 = p2 − p0 = (3−1, 2−1) = (2, 1)`.\n\nThe points form a boomerang exactly when these two vectors point in different directions.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "the plane",
              rows: [
                ["·", "·", "P1", "·"],
                ["·", "·", "·", "P2"],
                ["·", "P0", "·", "·"],
                ["·", "·", "·", "·"],
              ],
              states: { "0,2": "active", "1,3": "active", "2,1": "found" },
              caption: "column = x, row = y (the top row is y = 3)",
            },
            {
              kind: "vars",
              label: "vectors",
              items: [
                { name: "v1", value: "(1, 2)", state: "active" },
                { name: "v2", value: "(2, 1)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Cross: 1×1 − 2×2 = −3",
          body:
            "The 2D cross product is `v1.x × v2.y − v2.x × v1.y`. Its absolute value is twice the triangle's area, and its sign says which way `v2` turns from `v1`.\n\n`1×1 − 2×2 = 1 − 4 = −3` - non-zero, so the vectors are not parallel.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [{ kind: "calc", label: "cross", left: "1 × 1", op: "−", right: "2 × 2", result: "−3" }],
        },
        {
          title: "−3 ≠ 0 → boomerang",
          body: "A zero cross product would mean the vectors are parallel, i.e. the points are collinear. `−3 ≠ 0` is True.",
          pseudoLine: 5,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "the decision", left: "−3", op: "≠", right: "0", result: "True", verdict: "match", verdictText: "area ≠ 0" },
            { kind: "answer", label: "return", value: "true", sub: "one determinant decides it all" },
          ],
        },
        {
          title: "Duplicates already give 0",
          body:
            "What if two points coincide? Take `p1 = p0 = (1,1)` and keep `p2 = (3,2)`. Then `v1 = (0,0)` and the cross product is `0×1 − 2×0 = 0`.\n\nSo the same determinant that catches collinearity also catches duplicates - the separate set check is not needed.",
          pseudoLine: 5,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "a duplicate case",
              items: [
                { name: "p0", value: "(1, 1)" },
                { name: "p1", value: "(1, 1)", state: "found" },
                { name: "v1", value: "(0, 0)", state: "active" },
              ],
            },
            { kind: "calc", label: "cross", left: "0 × 1", op: "−", right: "2 × 0", result: "0", verdict: "too-small", verdictText: "0 means not a boomerang" },
          ],
        },
      ],
    },
  ],
};
