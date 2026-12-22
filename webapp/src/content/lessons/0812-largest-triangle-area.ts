import type { Lesson } from "../../lib/types";

export const largestTriangleArea: Lesson = {
  question: 812,
  statement:
    "Given an array of points on the X-Y plane where `points[i] = [xi, yi]`, return the area of the largest triangle that can be formed by any three different points. Answers within 10⁻⁵ of the real answer are accepted.",
  example: {
    input: "points = [[0,0],[0,1],[1,0],[0,2],[2,0]]",
    output: "2.0",
    explanation: "The points (0,0), (0,2) and (2,0) form a right triangle with legs 2 and 2: area 2·2/2 = 2.0.",
  },
  tags: ["Array", "Math", "Geometry"],
  approaches: [
    {
      id: "triple-loops",
      name: "Triple loops",
      tagline: "Try every ordered triple of indexes and keep the biggest determinant.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = 0.0",
        "for i in range(n - 2):",
        "    for j in range(i + 1, n - 1):",
        "        for k in range(j + 1, n):",
        "            xi, yi = points[i]",
        "            xj, yj = points[j]",
        "            xk, yk = points[k]",
        "            area = 0.5 * abs(xi*yj + xj*yk + xk*yi",
        "                             - xj*yi - xk*yj - xi*yk)",
        "            best = max(best, area)",
        "return best",
      ],
      code: `def largest_triangle_area(points):
    best = 0.0
    for i in range(len(points) - 2):
        for j in range(i + 1, len(points) - 1):
            for k in range(j + 1, len(points)):
                xi, yi = points[i]
                xj, yj = points[j]
                xk, yk = points[k]
                area = 0.5 * abs(xi * yj + xj * yk + xk * yi
                                - xj * yi - xk * yj - xi * yk)
                best = max(best, area)
    return best`,
      steps: [
        {
          title: "Ten candidate triangles",
          body:
            "Choose 3 of the 5 points: 5·4·3 / 6 = **10** triangles. The three nested loops visit each unordered triple exactly once - `i < j < k` guarantees no triangle is checked twice.\n\nWe start with `i = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,0)", "(0,2)", "(2,0)"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "triangles", value: "10" },
                { name: "best", value: "0.0" },
              ],
            },
          ],
        },
        {
          title: "The k loop completes a triple",
          body:
            "`j` and `k` finish the choice: for the very first triple the indexes are `i = 0, j = 1, k = 2`, i.e. the points (0,0), (0,1) and (1,0).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,0)", "(0,2)", "(2,0)"],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
              indexLabels: [0, 1, 2, 3, 4],
            },
          ],
        },
        {
          title: "Read the coordinates",
          body:
            "Unpack the three points into six numbers: `xi, yi = (0, 0)`, `xj, yj = (0, 1)`, `xk, yk = (1, 0)`. The formula below only uses these.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "xi, yi", value: "(0, 0)" },
                { name: "xj, yj", value: "(0, 1)", state: "active" },
                { name: "xk, yk", value: "(1, 0)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Evaluate the determinant",
          body:
            "Plug the six numbers in: `0·1 + 0·0 + 1·0 − 0·0 − 1·1 − 0·0 = −1`. The absolute value is 1, and half of it is the area.\n\n`0.5 * 1 = 0.5`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "0.5 × |determinant|",
              left: "1",
              op: "×",
              right: "0.5",
              result: "0.5",
            },
            {
              kind: "vars",
              items: [
                { name: "determinant", value: "−1" },
                { name: "area", value: "0.5" },
              ],
            },
          ],
        },
        {
          title: "best = max(0, 0.5)",
          body:
            "`best` keeps the largest area seen so far, so it becomes 0.5. Nothing else about this triangle is remembered.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "best", value: "0.5", state: "found" }] },
          ],
        },
        {
          title: "Collinear triple → area 0",
          body:
            "Next triple: (0,0), (0,1), (0,2) - all three sit on the vertical line x = 0. The determinant is `0`, so the area is 0 and `best` stays 0.5.\n\nDegenerate triangles are harmless - they simply never win.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,0)", "(0,2)", "(2,0)"],
              states: { 0: "active", 1: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 3, tone: "muted" },
              ],
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: "0", op: "×", right: "0.5", result: "0.0" },
          ],
        },
        {
          title: "The biggest triangle",
          body:
            "The triple (0,0), (0,2), (2,0) gives `0·2 + 0·0 + 2·0 − 0·0 − 2·2 − 0·0 = −4`. Absolute value 4, half is 2.0.\n\nThis is the right triangle from the example.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,0)", "(0,2)", "(2,0)"],
              states: { 0: "active", 3: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
                { name: "k", index: 4, tone: "muted" },
              ],
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: "4", op: "×", right: "0.5", result: "2.0", verdict: "match", verdictText: "new maximum" },
          ],
        },
        {
          title: "best becomes 2.0",
          body:
            "`best = max(0.5, 2.0) = 2.0`. The four triples that remain are evaluated the same way and all give at most 1.0, so nothing beats it.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "best", value: "2.0", state: "found" }] },
          ],
        },
        {
          title: "Return 2.0",
          body:
            "After all 10 triples, `best` is the answer. Correct, but 10 triples for 5 points; for n points there are n³/6 - that is why this is the slow version.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "2.0", sub: "the triangle (0,0), (0,2), (2,0)" },
          ],
        },
      ],
    },
    {
      id: "combinations-determinant",
      name: "Combinations + determinant",
      tagline: "Let itertools pick the triples, then use the compact determinant formula.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = 0.0",
        "for (x1, y1), (x2, y2), (x3, y3) in combinations(points, 3):",
        "    area = abs(x1*(y2 - y3) + x2*(y3 - y1) + x3*(y1 - y2)) / 2",
        "    best = max(best, area)",
        "return best",
      ],
      code: `from itertools import combinations

def largest_triangle_area(points):
    best = 0.0
    for (x1, y1), (x2, y2), (x3, y3) in combinations(points, 3):
        area = abs(x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2)) / 2
        best = max(best, area)
    return best`,
      steps: [
        {
          title: "Ten triples, each exactly once",
          body:
            "`combinations(points, 3)` yields all 10 triples in lexicographic index order, starting with (0, 1, 2).\n\nThe first triple is unpacked straight into six names: `x1, y1 = (0, 0)`, `x2, y2 = (0, 1)`, `x3, y3 = (1, 0)`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,0)", "(0,2)", "(2,0)"],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "p1", index: 0 },
                { name: "p2", index: 1, tone: "mint" },
                { name: "p3", index: 2, tone: "muted" },
              ],
              indexLabels: [0, 1, 2, 3, 4],
            },
          ],
        },
        {
          title: "First triple → area 0.5",
          body:
            "`x1(y2 − y3) = 0·(1 − 0) = 0`, `x2(y3 − y1) = 0·(0 − 0) = 0`, `x3(y1 − y2) = 1·(0 − 1) = −1`.\n\nSum: −1. Absolute value 1, divided by 2: **0.5**.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "|sum| / 2", left: "1", op: "÷", right: "2", result: "0.5" },
            {
              kind: "vars",
              items: [
                { name: "sum", value: "−1" },
                { name: "area", value: "0.5" },
              ],
            },
          ],
        },
        {
          title: "best = 0.5",
          body: "Same bookkeeping as before - keep the maximum.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [{ kind: "vars", items: [{ name: "best", value: "0.5", state: "found" }] }],
        },
        {
          title: "The biggest triple: (0,0), (0,2), (2,0)",
          body:
            "Later, combinations reaches indexes (0, 3, 4) - the right triangle from the example. Now `x1, y1 = (0, 0)`, `x2, y2 = (0, 2)`, `x3, y3 = (2, 0)`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,0)", "(0,2)", "(2,0)"],
              states: { 0: "active", 3: "compare", 4: "compare" },
              pointers: [
                { name: "p1", index: 0 },
                { name: "p2", index: 3, tone: "mint" },
                { name: "p3", index: 4, tone: "muted" },
              ],
              indexLabels: [0, 1, 2, 3, 4],
            },
          ],
        },
        {
          title: "Area = |−4| / 2 = 2.0",
          body:
            "`0·(2 − 0) + 0·(0 − 0) + 2·(0 − 2) = −4`. Absolute value 4, divided by 2: **2.0**.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "|sum| / 2", left: "4", op: "÷", right: "2", result: "2.0", verdict: "match", verdictText: "new maximum" },
            {
              kind: "vars",
              items: [
                { name: "sum", value: "−4" },
                { name: "area", value: "2.0" },
              ],
            },
          ],
        },
        {
          title: "best = 2.0",
          body: "The other 8 triples all produce at most 1.0, so this value survives.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [{ kind: "vars", items: [{ name: "best", value: "2.0", state: "found" }] }],
        },
        {
          title: "Loop done → return",
          body:
            "`combinations` removed the index bookkeeping, but the work is still one area per triple: O(n³).",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "2.0", sub: "all 10 triples checked" },
          ],
        },
      ],
    },
    {
      id: "shoelace-triples",
      name: "Shoelace over triples",
      tagline: "Translate each triangle to the origin and take the cross product of its two edge vectors.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = 0.0",
        "for i in range(n):",
        "    x1, y1 = points[i]",
        "    for j in range(i + 1, n):",
        "        x2, y2 = points[j]",
        "        for k in range(j + 1, n):",
        "            x3, y3 = points[k]",
        "            twice = abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1))",
        "            best = max(best, twice / 2)",
        "return best",
      ],
      code: `def largest_triangle_area(points):
    best = 0.0
    for i in range(len(points)):
        x1, y1 = points[i]
        for j in range(i + 1, len(points)):
            x2, y2 = points[j]
            for k in range(j + 1, len(points)):
                x3, y3 = points[k]
                twice = abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1))
                best = max(best, twice / 2)
    return best`,
      steps: [
        {
          title: "Translate p1 to the origin",
          body:
            "Shoelace formula: the area of a triangle is half the absolute cross product of two of its edges. With `u = p2 − p1` and `v = p3 − p1`, the area is `|u.x·v.y − v.x·u.y| / 2`.\n\nSubtracting p1 moves the triangle without changing its shape - only the two vectors matter.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,0)", "(0,2)", "(2,0)"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              indexLabels: [0, 1, 2, 3, 4],
            },
          ],
        },
        {
          title: "First triple: u = (0,1), v = (1,0)",
          body:
            "`u = (0 − 0, 1 − 0) = (0, 1)` and `v = (1 − 0, 0 − 0) = (1, 0)`. These are exactly the differences inside the `twice = ...` line.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,0)", "(0,2)", "(2,0)"],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "vars",
              items: [
                { name: "u = p2 − p1", value: "(0, 1)" },
                { name: "v = p3 − p1", value: "(1, 0)" },
              ],
            },
          ],
        },
        {
          title: "Cross = 0·0 − 1·1 = −1",
          body:
            "Cross product of u and v: `u.x·v.y − v.x·u.y = 0·0 − 1·1 = −1`. The absolute value is the double area: 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "u.x·v.y − v.x·u.y", left: "0·0", op: "−", right: "1·1", result: "−1" },
            { kind: "vars", items: [{ name: "twice", value: "|−1| = 1" }] },
          ],
        },
        {
          title: "best = max(0, 1/2)",
          body: "Divide by two inside `max`: the area is 0.5, so `best` becomes 0.5.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "vars", items: [{ name: "best", value: "0.5", state: "found" }] }],
        },
        {
          title: "Big triangle: u = (0,2), v = (2,0)",
          body:
            "For (0,0), (0,2), (2,0): `u = (0 − 0, 2 − 0) = (0, 2)` and `v = (2 − 0, 0 − 0) = (2, 0)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["(0,0)", "(0,1)", "(1,0)", "(0,2)", "(2,0)"],
              states: { 0: "active", 3: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
                { name: "k", index: 4, tone: "muted" },
              ],
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "vars",
              items: [
                { name: "u = p2 − p1", value: "(0, 2)" },
                { name: "v = p3 − p1", value: "(2, 0)" },
              ],
            },
          ],
        },
        {
          title: "Cross = 0·0 − 2·2 = −4",
          body:
            "`u.x·v.y − v.x·u.y = 0·0 − 2·2 = −4`, so the double area is 4 and the area is 2.0.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "u.x·v.y − v.x·u.y", left: "0·0", op: "−", right: "2·2", result: "−4" },
            { kind: "vars", items: [{ name: "twice", value: "|−4| = 4" }] },
          ],
        },
        {
          title: "best = 2.0",
          body: "`max(0.5, 4/2) = 2.0`. No other triple has a larger cross product, so this stays the maximum.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "vars", items: [{ name: "best", value: "2.0", state: "found" }] }],
        },
        {
          title: "Two products, not six",
          body:
            "Each triple now costs 2 multiplications and 1 subtraction, versus 6 multiplications for the determinant of absolute coordinates. And because only differences appear, translating every point leaves the answer unchanged.\n\nThe algorithm is still O(n³) - there is no way around trying triples at this input size - but each triple is cheaper and numerically safer.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "2.0", sub: "|u × v| / 2 maximised over triples" },
          ],
        },
      ],
    },
  ],
};
