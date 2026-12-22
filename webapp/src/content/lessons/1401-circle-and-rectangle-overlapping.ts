import type { Lesson } from "../../lib/types";

export const circleAndRectangleOverlapping: Lesson = {
  question: 1401,
  statement:
    "Given a circle `(radius, xCenter, yCenter)` and an axis-aligned rectangle `(x1, y1, x2, y2)` whose bottom-left corner is `(x1, y1)` and top-right corner is `(x2, y2)`, return `true` if the circle and the rectangle share at least one point.",
  example: {
    input: "radius = 1, xCenter = 0, yCenter = 0, x1 = 1, y1 = -1, x2 = 3, y2 = 1",
    output: "True",
    explanation:
      "The rectangle's nearest point to the circle's center is (1, 0) - exactly one radius away - so the circle touches the rectangle's left edge at that point.",
  },
  tags: ["Math", "Geometry"],
  approaches: [
    {
      id: "case-analysis",
      name: "Case analysis",
      tagline: "Enumerate every way they can meet: center inside, corner inside, or circle crossing an edge.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "def check_overlap(radius, xc, yc, x1, y1, x2, y2):",
        "    near(x, y) = (x - xc)**2 + (y - yc)**2 <= radius**2",
        "    if x1 <= xc <= x2 and y1 <= yc <= y2: return True",
        "    for each corner: if near(corner): return True",
        "    clamp xc into [x1, x2] and yc into [y1, y2]",
        "    for each edge: if near(closest point on edge): return True",
        "    return False",
      ],
      code: `def check_overlap(radius, xc, yc, x1, y1, x2, y2):
    def near(x, y):
        return (x - xc) ** 2 + (y - yc) ** 2 <= radius ** 2
    if x1 <= xc <= x2 and y1 <= yc <= y2:
        return True
    corners = [(x1, y1), (x1, y2), (x2, y1), (x2, y2)]
    if any(near(cx, cy) for cx, cy in corners):
        return True
    x_clamped = min(max(xc, x1), x2)
    y_clamped = min(max(yc, y1), y2)
    edges = [(x1, y_clamped), (x2, y_clamped), (x_clamped, y1), (x_clamped, y2)]
    return any(near(ex, ey) for ex, ey in edges)`,
      steps: [
        {
          title: "When can they share a point?",
          body:
            "Two shapes overlap if a single point belongs to both. For a circle and an axis-aligned rectangle only three situations can produce one: the circle's center lies inside the rectangle, a rectangle corner lies inside the circle, or the circle crosses one of the rectangle's four edges.\n\nThe picture places the circle (C) and the rectangle (R) on the example plane.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "C", "R", "R", "R"],
                ["C", "C", "CR", "R", "R"],
                ["·", "C", "R", "R", "R"],
              ],
              caption: "x = -1…3 left → right · y = 1 (top) … -1 (bottom) · C = circle · R = rectangle",
            },
            {
              kind: "array",
              label: "circle",
              values: [1, 0, 0],
              indexLabels: ["r", "xc", "yc"],
            },
            {
              kind: "array",
              label: "rectangle",
              values: [1, -1, 3, 1],
              indexLabels: ["x1", "y1", "x2", "y2"],
            },
          ],
        },
        {
          title: "Is the center inside the rectangle?",
          body:
            "The center is `(0, 0)`; the rectangle spans `x ∈ [1, 3]` and `y ∈ [-1, 1]`. Both interval checks must hold.\n\nCompute them: `0 ∈ [1, 3]` is false while `0 ∈ [-1, 1]` is true - the `and` of the two is false, so this case does not fire.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "C", "R", "R", "R"],
                ["C", "C", "CR", "R", "R"],
                ["·", "C", "R", "R", "R"],
              ],
              states: { "1,1": "active" },
              caption: "the center (0, 0) is the highlighted cell",
            },
            { kind: "calc", left: "0", op: "∈", right: "[1, 3]", result: "False", verdict: "too-small", verdictText: "0 lies left of the rectangle" },
            { kind: "calc", left: "0", op: "∈", right: "[-1, 1]", result: "True" },
            { kind: "vars", items: [{ name: "center inside", value: "no (x fails)", state: "muted" }] },
          ],
        },
        {
          title: "Any corner inside the circle?",
          body:
            "Corners: `(1,-1)`, `(1,1)`, `(3,-1)`, `(3,1)`. A point is inside the circle when its squared distance to `(0,0)` is at most `r² = 1` - no square roots needed.\n\nCompute all four: 2, 2, 10 and 10. The smallest is 2, still greater than 1, so no corner helps.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "C", "R", "R", "R"],
                ["C", "C", "CR", "R", "R"],
                ["·", "C", "R", "R", "R"],
              ],
              states: { "0,2": "compare", "0,4": "compare", "2,2": "compare", "2,4": "compare" },
              caption: "the four corners of the rectangle",
            },
            {
              kind: "array",
              label: "corner squared distances",
              values: [2, 2, 10, 10],
              indexLabels: ["(1,-1)", "(1,1)", "(3,-1)", "(3,1)"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "min 2 > r² = 1 → all corners outside",
            },
          ],
        },
        {
          title: "Nearest point on each edge",
          body:
            "For an edge, the closest point is the center clamped along it: on `x = 1` keep y in `[-1, 1]`; on `y = -1` keep x in `[1, 3]`. That gives `(1,0)`, `(3,0)`, `(1,-1)` and `(1,1)`.\n\nTheir squared distances are 1, 9, 2 and 2 - the left edge is the closest one.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "C", "R", "R", "R"],
                ["C", "C", "CR", "R", "R"],
                ["·", "C", "R", "R", "R"],
              ],
              states: { "0,2": "active", "2,2": "active", "1,2": "active", "1,4": "active" },
              caption: "nearest point on each edge: (1,0), (3,0), (1,-1), (1,1)",
            },
            {
              kind: "array",
              label: "edge squared distances",
              values: [1, 9, 2, 2],
              indexLabels: ["left", "right", "bottom", "top"],
              states: { 0: "compare" },
            },
            { kind: "vars", items: [{ name: "x_clamped", value: "1" }, { name: "y_clamped", value: "0" }] },
          ],
          note: {
            kind: "tip",
            title: "Clamping is the nearest point",
            text: "For an axis-aligned edge, the closest point keeps the fixed coordinate and clamps the other one into the segment - exactly what min/max does here.",
          },
        },
        {
          title: "Left edge: 1 ≤ 1",
          body:
            "The smallest edge distance is 1 on the left edge, reached at `(1, 0)`. Compare it with `r² = 1`: `1 ≤ 1` is true, so that point lies in the circle and in the rectangle.\n\nReturn True.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "C", "R", "R", "R"],
                ["C", "C", "CR", "R", "R"],
                ["·", "C", "R", "R", "R"],
              ],
              states: { "1,2": "found" },
              caption: "shared point (1, 0)",
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "distance ≤ radius → point on the circle",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "One shared point is enough - `(1, 0)` belongs to both shapes.\n\nThe case analysis is correct but long: three cases, four corners and four edges all need care.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "True",
              sub: "shared point (1, 0) · O(1) time · O(1) space",
            },
          ],
        },
      ],
    },
    {
      id: "clamp-nearest-point",
      name: "Clamp to the nearest point",
      tagline: "The closest rectangle point to the center is the center clamped per axis - test it once against the circle.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "x = min(max(xc, x1), x2)",
        "y = min(max(yc, y1), y2)",
        "return (x - xc)**2 + (y - yc)**2 <= radius**2",
      ],
      code: `def check_overlap(radius, xc, yc, x1, y1, x2, y2):
    x = min(max(xc, x1), x2)
    y = min(max(yc, y1), y2)
    return (x - xc) ** 2 + (y - yc) ** 2 <= radius ** 2`,
      steps: [
        {
          title: "Only the nearest point matters",
          body:
            "If the closest point of the rectangle to the circle's center is inside the circle, the shapes overlap. If even that closest point is outside, every other rectangle point is farther away - nothing can overlap.\n\nFor an axis-aligned rectangle the closest point is just the center clamped per axis: x into `[x1, x2]`, y into `[y1, y2]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "C", "R", "R", "R"],
                ["C", "C", "CR", "R", "R"],
                ["·", "C", "R", "R", "R"],
              ],
              caption: "x = -1…3 left → right · y = 1 (top) … -1 (bottom)",
            },
            {
              kind: "array",
              label: "circle",
              values: [1, 0, 0],
              indexLabels: ["r", "xc", "yc"],
            },
            {
              kind: "array",
              label: "rectangle",
              values: [1, -1, 3, 1],
              indexLabels: ["x1", "y1", "x2", "y2"],
            },
          ],
        },
        {
          title: "Clamp x into [1, 3]",
          body:
            "`xCenter = 0` is left of the rectangle, so the nearest allowed x is `x1 = 1`. Concretely `min(max(0, 1), 3)`: first `max(0, 1) = 1`, then `min(1, 3) = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "C", "R", "R", "R"],
                ["C", "C", "CR", "R", "R"],
                ["·", "C", "R", "R", "R"],
              ],
              states: { "0,2": "active", "1,2": "active", "2,2": "active" },
              caption: "column x = 1 is the nearest column",
            },
            { kind: "calc", left: "0", op: "clamped to", right: "[1, 3]", result: "1" },
            { kind: "vars", items: [{ name: "xc", value: "0" }, { name: "x1", value: "1" }, { name: "x2", value: "3" }] },
          ],
        },
        {
          title: "Clamp y into [-1, 1]",
          body:
            "`yCenter = 0` already lies inside `[-1, 1]`, so clamping changes nothing: `min(max(0, -1), 1) = min(0, 1) = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "C", "R", "R", "R"],
                ["C", "C", "CR", "R", "R"],
                ["·", "C", "R", "R", "R"],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active", "1,3": "active", "1,4": "active" },
              caption: "row y = 0 is already inside the rectangle's y-range",
            },
            { kind: "calc", left: "0", op: "clamped to", right: "[-1, 1]", result: "0" },
            { kind: "vars", items: [{ name: "yc", value: "0" }, { name: "y1", value: "-1" }, { name: "y2", value: "1" }] },
          ],
        },
        {
          title: "dx = 1 - 0 and dy = 0 - 0",
          body:
            "The nearest point is `(1, 0)`; the center is `(0, 0)`. Compute the offsets one axis at a time: `dx = 1 - 0 = 1` and `dy = 0 - 0 = 0`.\n\nThey are the legs of the right triangle from the center to the nearest point.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "C", "R", "R", "R"],
                ["C", "C", "CR", "R", "R"],
                ["·", "C", "R", "R", "R"],
              ],
              states: { "1,1": "active", "1,2": "compare" },
              caption: "center (0, 0) → nearest point (1, 0)",
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", left: "0", op: "−", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "nearest", value: "(1, 0)" }] },
          ],
        },
        {
          title: "1² + 0² = 1 ≤ r² = 1",
          body:
            "Squared distance: `1² + 0² = 1`. Compare with `radius² = 1² = 1`.\n\n`1 ≤ 1` is true - the nearest point sits exactly on the circle - so return True.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "C", "R", "R", "R"],
                ["C", "C", "CR", "R", "R"],
                ["·", "C", "R", "R", "R"],
              ],
              states: { "1,2": "found" },
              caption: "the nearest point (1, 0) is on the circle",
            },
            {
              kind: "calc",
              left: "1² + 0²",
              op: "≤",
              right: "1²",
              result: "True",
              verdict: "match",
              verdictText: "distance 1 equals radius 1",
            },
          ],
          note: {
            kind: "tip",
            title: "No square roots",
            text: "Comparing squared distances is equivalent because both sides are non-negative - and it stays exact with integer coordinates.",
          },
        },
        {
          title: "A miss: center (1, 1)",
          body:
            "Clamp: `x = min(max(1, 1), 2) = 1` and `y = min(max(1, -3), -1) = -1`, so the nearest point is `(1, -1)`. Offsets: `dx = 0`, `dy = -1 - 1 = -2`.\n\nSquared distance `0² + (-2)² = 4`, greater than `r² = 1` - no overlap, return False.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "rectangle",
              values: [1, -3, 2, -1],
              indexLabels: ["x1", "y1", "x2", "y2"],
            },
            { kind: "vars", items: [{ name: "nearest", value: "(1, -1)" }, { name: "center", value: "(1, 1)" }] },
            {
              kind: "calc",
              left: "0² + (−2)²",
              op: "≤",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "4 > 1 → outside the circle",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "For the main example the nearest point is exactly one radius away, so the answer is True.\n\nTwo clamps and one comparison: O(1) time, O(1) space, and no case analysis to get wrong.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "True",
              sub: "nearest point (1, 0) · distance 1 = radius 1",
            },
          ],
        },
      ],
    },
  ],
};
