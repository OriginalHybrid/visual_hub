import type { Lesson } from "../../lib/types";

export const convexPolygon: Lesson = {
  question: 469,
  statement:
    "Given the vertices of a simple polygon in order, `points[i] = [x_i, y_i]`, return `true` if the polygon is convex. Every interior angle must be at most 180° - the boundary may never fold inward. Consecutive collinear vertices are allowed.",
  example: {
    input: "points = [[0,0],[0,1],[1,1],[1,0]]",
    output: "true",
    explanation: "This square turns the same way at every vertex, so it is convex.",
  },
  tags: ["Math", "Geometry"],
  approaches: [
    {
      id: "half-planes",
      name: "Every edge, every point",
      tagline: "The literal definition: for each edge, every vertex must lie on one side of its line.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for each edge a -> b:",
        "    signs = empty set",
        "    for each vertex p:",
        "        cross = (b - a) x (p - a)",
        "        if cross != 0:",
        "            signs.add(sign of cross)",
        "    if signs has both + and -:",
        "        return False",
        "return True",
      ],
      code: `def is_convex(points):
    n = len(points)
    for i in range(n):
        a, b = points[i], points[(i + 1) % n]
        signs = set()
        for p in points:
            cross = (b[0]-a[0])*(p[1]-a[1]) - (b[1]-a[1])*(p[0]-a[0])
            if cross:
                signs.add(1 if cross > 0 else -1)
        if len(signs) > 1:
            return False
    return True`,
      steps: [
        {
          title: "One edge at a time",
          body:
            "A polygon is convex exactly when each edge behaves like a wall: the whole polygon lies on one side of the line through that edge.\n\nThe cross product `(b - a) × (p - a)` says which side a vertex `p` is on - positive, negative, or zero when it sits on the line. Start with the square and the edge `(0,0) → (0,1)`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,1)", "(1,0)"],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "edge", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "edge", value: "0 → 1" },
              ],
            },
          ],
        },
        {
          title: "Cross products for one edge",
          body:
            "With `b - a = (0,1)`, each cross simplifies to `0·(p.y) − 1·(p.x) = −p.x`.\n\nThe endpoints give 0, and both remaining vertices lie to the right: `(1,1) → −1` and `(1,0) → −1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,1)", "(1,0)"],
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "b − a = (0,1)", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "p = (1,1)",
              left: "(0,1)",
              op: "×",
              right: "(1,1)",
              result: "−1",
            },
            {
              kind: "vars",
              items: [
                { name: "p = (0,0)", value: "cross = 0" },
                { name: "p = (0,1)", value: "cross = 0" },
                { name: "p = (1,1)", value: "cross = −1", state: "active" },
                { name: "p = (1,0)", value: "cross = −1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "A single sign → edge passes",
          body:
            "The non-zero crosses are all −1, so `signs = {−1}` and `len(signs) > 1` is false. This edge keeps the polygon on one side - continue with the next edge.\n\nMixed signs would mean the edge line cuts through the polygon, the mark of a concave dent.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "signs",
              entries: [{ key: "−1", value: "only sign", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "edge", value: "0 → 1" },
                { name: "verdict", value: "pass", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Second edge: (0,1) → (1,1)",
          body:
            "`b - a = (1,0)`, so each cross is `1·(p.y − 1) − 0·(p.x) = p.y − 1`: `(0,0) → −1`, `(0,1) → 0`, `(1,1) → 0`, `(1,0) → −1`.\n\nOnce again every non-zero value has the same sign.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,1)", "(1,0)"],
              states: { 0: "compare", 1: "active", 2: "active", 3: "compare" },
              pointers: [
                { name: "a", index: 1 },
                { name: "b", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "b − a = (1,0)", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "p = (0,0)",
              left: "(1,0)",
              op: "×",
              right: "(0,−1)",
              result: "−1",
            },
            {
              kind: "vars",
              items: [
                { name: "p = (0,0)", value: "cross = −1" },
                { name: "p = (0,1)", value: "cross = 0" },
                { name: "p = (1,1)", value: "cross = 0" },
                { name: "p = (1,0)", value: "cross = −1" },
              ],
            },
          ],
        },
        {
          title: "All four edges agree",
          body:
            "The last two edges behave the same: every non-zero cross is −1, so every `signs` set is exactly `{−1}`.\n\nFour edges, four single-signed sets - no edge separates the polygon from itself.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "signs per edge",
              entries: [
                { key: "(0,0)→(0,1)", value: "−1" },
                { key: "(0,1)→(1,1)", value: "−1" },
                { key: "(1,1)→(1,0)", value: "−1" },
                { key: "(1,0)→(0,0)", value: "−1" },
              ],
            },
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,1)", "(1,0)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "No edge split it → convex",
          body:
            "Every edge had a single sign, so the loop never returned `False`: the polygon is convex.\n\nCost: n edges × n vertices = n² cross products. Correct, but wasteful for a polygon with 10,000 vertices - the next approach does one pass.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "The cost of the literal check",
            text: "Each edge is compared with every vertex, so the work grows with n². Reusing the turns between neighbouring edges brings it down to O(n).",
          },
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,1)", "(1,0)"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "True",
              sub: "every edge kept the polygon on one side",
            },
          ],
        },
      ],
    },
    {
      id: "turn-signs",
      name: "Turn-sign scan",
      tagline: "Walk the boundary once: every turn must bend the same way. Stop at the first flip.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prev = 0",
        "for i in range(n):",
        "    a, b, c = points[i], points[i+1], points[i+2]   # indices mod n",
        "    cross = (b - a) x (c - b)",
        "    if cross == 0: continue",
        "    if prev * cross < 0:",
        "        return False",
        "    prev = cross",
        "return True",
      ],
      code: `def is_convex(points):
    n, prev = len(points), 0
    for i in range(n):
        a, b, c = points[i], points[(i + 1) % n], points[(i + 2) % n]
        cross = (b[0]-a[0])*(c[1]-b[1]) - (b[1]-a[1])*(c[0]-b[0])
        if cross == 0:
            continue
        if prev * cross < 0:
            return False
        prev = cross
    return True`,
      steps: [
        {
          title: "Walk the boundary once",
          body:
            "Trace the concave pentagon `[[0,0],[0,10],[10,10],[10,0],[5,5]]` - a 10×10 square with the bottom edge folded in to the centre `(5,5)`.\n\nAt each vertex `b` compare the incoming direction `b - a` with the outgoing `c - b`. Their cross product is the turn: negative bends clockwise, positive counter-clockwise, zero is straight. Convex means every turn bends the same way, so we only remember the last non-zero turn in `prev`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,10)", "(10,10)", "(10,0)", "(5,5)"],
              states: { 1: "active" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
                { name: "c", index: 2 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "0" },
                { name: "n", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Turn at (0,10): −100",
          body:
            "`b - a = (0,10) − (0,0) = (0,10)` and `c - b = (10,10) − (0,10) = (10,0)`.\n\nCross product: `0·0 − 10·10 = −100`. Negative - this corner bends clockwise.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,10)", "(10,10)", "(10,0)", "(5,5)"],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
                { name: "c", index: 2 },
              ],
              connectors: [
                { from: 0, to: 1, label: "b − a", tone: "amber" },
                { from: 1, to: 2, label: "c − b", tone: "mint" },
              ],
            },
            { kind: "calc", label: "cross", left: "(0,10)", op: "×", right: "(10,0)", result: "−100" },
          ],
        },
        {
          title: "0 × (−100) is not negative",
          body:
            "`prev` is still 0 on the first turn, and `0 × (−100) = 0` is not negative - there is no earlier direction to contradict. Store `prev = −100` and move on.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "prev × cross",
              left: "0",
              op: "×",
              right: "−100",
              result: "0",
              verdictText: "not < 0 → keep going",
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "−100", state: "new" },
                { name: "cross", value: "−100" },
              ],
            },
          ],
        },
        {
          title: "Turn at (10,10): −100 again",
          body:
            "`b - a = (10,10) − (0,10) = (10,0)` and `c - b = (10,0) − (10,10) = (0,−10)`.\n\nCross: `10·(−10) − 0·0 = −100`. Same direction as the previous corner.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,10)", "(10,10)", "(10,0)", "(5,5)"],
              states: { 1: "visited", 2: "active", 3: "compare" },
              pointers: [
                { name: "a", index: 1 },
                { name: "b", index: 2, tone: "mint" },
                { name: "c", index: 3 },
              ],
              connectors: [
                { from: 1, to: 2, label: "b − a", tone: "amber" },
                { from: 2, to: 3, label: "c − b", tone: "mint" },
              ],
            },
            { kind: "calc", label: "cross", left: "(10,0)", op: "×", right: "(0,−10)", result: "−100" },
          ],
        },
        {
          title: "(−100) × (−100) → agree",
          body:
            "The product of two negative turns is positive, `10,000 ≥ 0`, so the direction did not flip. `prev` stays `−100`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "prev × cross",
              left: "−100",
              op: "×",
              right: "−100",
              result: "10000",
              verdictText: "≥ 0 → same direction",
            },
            { kind: "vars", items: [{ name: "prev", value: "−100" }] },
          ],
        },
        {
          title: "Turn at (10,0): −50",
          body:
            "`b - a = (10,0) − (10,10) = (0,−10)` and `c - b = (5,5) − (10,0) = (−5,5)`.\n\nCross: `0·5 − (−10)·(−5) = −50`. Still clockwise.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,10)", "(10,10)", "(10,0)", "(5,5)"],
              states: { 2: "visited", 3: "active", 4: "compare" },
              pointers: [
                { name: "a", index: 2 },
                { name: "b", index: 3, tone: "mint" },
                { name: "c", index: 4 },
              ],
              connectors: [
                { from: 2, to: 3, label: "b − a", tone: "amber" },
                { from: 3, to: 4, label: "c − b", tone: "mint" },
              ],
            },
            { kind: "calc", label: "cross", left: "(0,−10)", op: "×", right: "(−5,5)", result: "−50" },
          ],
        },
        {
          title: "(−100) × (−50) → agree",
          body:
            "`5,000 ≥ 0` again - same clockwise direction. Now `prev` becomes `−50`, the most recent turn.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "prev × cross",
              left: "−100",
              op: "×",
              right: "−50",
              result: "5000",
              verdictText: "≥ 0 → same direction",
            },
            { kind: "vars", items: [{ name: "prev", value: "−50", state: "new" }] },
          ],
        },
        {
          title: "Turn at (5,5): +50",
          body:
            "`b - a = (5,5) − (10,0) = (−5,5)` and `c - b = (0,0) − (5,5) = (−5,−5)`.\n\nCross: `(−5)·(−5) − 5·(−5) = 25 + 25 = +50`. This turn is counter-clockwise - it points the other way.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,10)", "(10,10)", "(10,0)", "(5,5)"],
              states: { 0: "compare", 3: "visited", 4: "active" },
              pointers: [
                { name: "a", index: 3 },
                { name: "b", index: 4, tone: "mint" },
                { name: "c", index: 0 },
              ],
              connectors: [
                { from: 3, to: 4, label: "b − a", tone: "amber" },
                { from: 4, to: 0, label: "c − b", tone: "mint" },
              ],
            },
            { kind: "calc", label: "cross", left: "(−5,5)", op: "×", right: "(−5,−5)", result: "+50" },
          ],
        },
        {
          title: "(−50) × 50 < 0 → flip",
          body:
            "Now the product is negative: `(−50) × 50 = −2500 < 0`. One turn went clockwise, the next counter-clockwise - the boundary changed direction, which is exactly a reflex angle at `(5,5)`.\n\nA convex polygon can never do that, so return `False` immediately.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "prev × cross",
              left: "−50",
              op: "×",
              right: "50",
              result: "−2500",
              verdict: "too-small",
              verdictText: "negative → mixed turn directions",
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "−50" },
                { name: "cross", value: "+50", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return False",
          body:
            "The dent at `(5,5)` flips the turning direction, so the polygon is not convex. Each vertex is visited once with O(1) arithmetic: O(n) time, O(1) space.\n\nFor the square every turn would be `−1`, so `prev × cross` stays positive and the loop ends with `True`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,10)", "(10,10)", "(10,0)", "(5,5)"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "False",
              sub: "turn at (5,5) has the opposite sign",
            },
          ],
        },
      ],
    },
  ],
};
