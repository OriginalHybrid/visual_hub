import type { Lesson } from "../../lib/types";

export const queriesOnNumberOfPointsInsideACircle: Lesson = {
  question: 1828,
  statement:
    "You are given an array `points` where `points[i] = [xi, yi]`, and an array `queries` where `queries[j] = [xj, yj, rj]` describes a circle centred at `(xj, yj)` with radius `rj`. For each query, count the points whose distance to the centre is at most the radius, and return the counts as an array `answer`.",
  example: {
    input: "points = [[1,3],[3,3],[5,3],[2,2]], queries = [[2,3,1],[4,3,1],[1,1,2]]",
    output: "[3, 2, 2]",
    explanation: "Circle 0 holds 3 points, circle 1 holds 2, and circle 2 holds 2.",
  },
  tags: ["Array", "Math", "Geometry"],
  approaches: [
    {
      id: "sqrt-distance",
      name: "Distance with sqrt",
      tagline: "The literal definition: measure the Euclidean distance and compare it with the radius.",
      time: "O(q · n)",
      space: "O(1)",
      pseudocode: [
        "answer = []",
        "for each query (xj, yj, r):",
        "    inside = 0",
        "    for each point (x, y):",
        "        dist = sqrt((x - xj)^2 + (y - yj)^2)",
        "        if dist <= r:",
        "            inside += 1",
        "    answer.append(inside)",
        "return answer",
      ],
      code: `def count_points(points, queries):
    answer = []
    for xj, yj, r in queries:
        inside = 0
        for x, y in points:
            dist = ((x - xj) ** 2 + (y - yj) ** 2) ** 0.5
            if dist <= r:
                inside += 1
        answer.append(inside)
    return answer`,
      steps: [
        {
          title: "Every query tries every point",
          body:
            "There are 3 queries and 4 points, so the double loop performs 12 distance checks. A point is inside the circle when its distance to the centre is at most the radius.\n\nStart with query 0: centre `(2, 3)`, radius `1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              caption: "row i = (x, y)",
            },
            {
              kind: "matrix",
              label: "queries",
              rows: [[2, 3, 1], [4, 3, 1], [1, 1, 2]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row j = (xj, yj, r)",
            },
            { kind: "vars", items: [{ name: "answer", value: "[]" }] },
          ],
        },
        {
          title: "Point 0: dx = −1, dy = 0",
          body:
            "Take `P0 = (1, 3)` and the centre `(2, 3)`. The differences are `1 - 2 = -1` and `3 - 3 = 0`.\n\nSquare and add: `1 + 0 = 1`, so `dist = √1 = 1.0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "matrix",
              label: "queries",
              rows: [[2, 3, 1], [4, 3, 1], [1, 1, 2]],
              states: { "0,0": "compare", "0,1": "compare" },
            },
            { kind: "calc", label: "dx² + dy²", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "dx", value: "−1" },
                { name: "dy", value: "0" },
                { name: "dist", value: "√1 = 1.0" },
              ],
            },
          ],
        },
        {
          title: "1.0 ≤ 1 → inside",
          body:
            "Compare with the radius: `1.0 <= 1` is true, so the point counts - a point exactly on the circle is still inside.\n\n`inside` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Careful with floats",
            text: "√1 is exact here, but most distances are irrational - √5 = 2.23606... - and binary floats round them. A point at distance exactly r can land a hair above r and be wrongly rejected.",
          },
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "calc",
              label: "dist vs r",
              left: "1.0",
              op: "≤",
              right: "1",
              result: "true",
              verdict: "match",
              verdictText: "boundary counts → inside",
            },
            { kind: "vars", items: [{ name: "inside", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Point 1: √1 ≤ 1 → inside",
          body:
            "`P1 = (3, 3)`: `dx = 1`, `dy = 0`, so `dist = √1 = 1.0` - inside again.\n\n`inside` becomes 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "calc",
              label: "dist vs r",
              left: "1.0",
              op: "≤",
              right: "1",
              result: "true",
              verdict: "match",
              verdictText: "inside",
            },
            { kind: "vars", items: [{ name: "inside", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Point 2: √9 = 3 > 1 → outside",
          body:
            "`P2 = (5, 3)`: `dx = 3`, `dy = 0`, so `dist = √9 = 3.0`.\n\n`3.0 <= 1` is false - the point is skipped and `inside` stays at 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "out", "2,1": "out" },
            },
            {
              kind: "calc",
              label: "dist vs r",
              left: "3.0",
              op: "≤",
              right: "1",
              result: "false",
              verdict: "too-big",
              verdictText: "3 > 1 → outside",
            },
            { kind: "vars", items: [{ name: "inside", value: "2" }] },
          ],
        },
        {
          title: "Point 3: √1 ≤ 1 → inside",
          body:
            "`P3 = (2, 2)`: `dx = 0`, `dy = -1`, so `dist = √1 = 1.0` - inside.\n\n`inside` becomes 3, and every point of query 0 has been checked.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "out", "2,1": "out", "3,0": "found", "3,1": "found" },
            },
            {
              kind: "calc",
              label: "dist vs r",
              left: "1.0",
              op: "≤",
              right: "1",
              result: "true",
              verdict: "match",
              verdictText: "inside",
            },
            { kind: "vars", items: [{ name: "inside", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Store the first count",
          body:
            "The inner loop is done, so `answer.append(inside)` records 3 for query 0: `answer = [3]`.\n\nThen the outer loop moves to query 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [[2, 3, 1], [4, 3, 1], [1, 1, 2]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "inside", value: "3" },
                { name: "answer", value: "[3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query 1: centre (4, 3), r = 1",
          body:
            "Distances from `(4, 3)`: P0 = 3, P1 = 1, P2 = 1, P3 = √5 ≈ 2.24.\n\nOnly P1 and P2 are inside, so `answer` becomes `[3, 2]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [[2, 3, 1], [4, 3, 1], [1, 1, 2]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "out", "0,1": "out", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found", "3,0": "out", "3,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "P0", value: "3 ✗" },
                { name: "P1", value: "1 ✓" },
                { name: "P2", value: "1 ✓" },
                { name: "P3", value: "√5 ≈ 2.24 ✗" },
                { name: "answer", value: "[3, 2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query 2: centre (1, 1), r = 2",
          body:
            "Distances from `(1, 1)`: P0 = 2 (exactly the radius - inside), P1 = √8 ≈ 2.83, P2 = √20 ≈ 4.47, P3 = √2 ≈ 1.41.\n\nP0 and P3 qualify, so `answer` becomes `[3, 2, 2]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [[2, 3, 1], [4, 3, 1], [1, 1, 2]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "found", "0,1": "found", "1,0": "out", "1,1": "out", "2,0": "out", "2,1": "out", "3,0": "found", "3,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "P0", value: "2 ✓" },
                { name: "P1", value: "√8 ≈ 2.83 ✗" },
                { name: "P2", value: "√20 ≈ 4.47 ✗" },
                { name: "P3", value: "√2 ≈ 1.41 ✓" },
                { name: "answer", value: "[3, 2, 2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return [3, 2, 2]",
          body:
            "All queries are processed. The result matches the expected output `[3, 2, 2]`.\n\nEach query scanned all n points, for `O(q · n)` time - correct, but it pays for a square root on every single check.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "[3, 2, 2]", sub: "O(q · n) distance checks" }],
        },
      ],
    },
    {
      id: "squared-distance",
      name: "Squared distance",
      tagline: "Compare dx² + dy² with r² - same ordering, no square root, no floats.",
      time: "O(q · n)",
      space: "O(1)",
      pseudocode: [
        "answer = []",
        "for each query (xj, yj, r):",
        "    inside = 0",
        "    for each point (x, y):",
        "        if (x - xj)^2 + (y - yj)^2 <= r^2:",
        "            inside += 1",
        "    answer.append(inside)",
        "return answer",
      ],
      code: `def count_points(points, queries):
    answer = []
    for xj, yj, r in queries:
        inside = 0
        for x, y in points:
            if (x - xj) ** 2 + (y - yj) ** 2 <= r * r:
                inside += 1
        answer.append(inside)
    return answer`,
      steps: [
        {
          title: "Drop the square root",
          body:
            "Distance and squared distance are ordered the same way for non-negative numbers: `dist <= r` exactly when `dist² <= r²`.\n\nSo the inner test becomes `dx² + dy² <= r * r` - all integer arithmetic, no `sqrt`, no rounding. `r²` for query 0 is `1 * 1 = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              caption: "row i = (x, y)",
            },
            {
              kind: "matrix",
              label: "queries",
              rows: [[2, 3, 1], [4, 3, 1], [1, 1, 2]],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row j = (xj, yj, r)",
            },
            { kind: "vars", items: [{ name: "r²", value: "1" }, { name: "answer", value: "[]" }] },
          ],
        },
        {
          title: "P0: 1 + 0 = 1 ≤ 1 → inside",
          body:
            "`P0 = (1, 3)` vs centre `(2, 3)`: `dx = -1`, `dy = 0`, so `dx² + dy² = 1 + 0 = 1`.\n\n`1 <= 1` is true - the point sits exactly on the circle and still counts. `inside` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "matrix",
              label: "queries",
              rows: [[2, 3, 1], [4, 3, 1], [1, 1, 2]],
              states: { "0,0": "compare", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "dx", value: "−1" },
                { name: "dy", value: "0" },
                { name: "dx² + dy²", value: "1 + 0 = 1" },
                { name: "r²", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "1",
              result: "true",
              verdict: "match",
              verdictText: "boundary counts → inside",
            },
          ],
        },
        {
          title: "P1: 1 + 0 = 1 ≤ 1 → inside",
          body:
            "`P1 = (3, 3)`: `dx = 1`, `dy = 0`, so `1 + 0 = 1 <= 1` - inside.\n\n`inside` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "dx² + dy²", value: "1 + 0 = 1" },
                { name: "r²", value: "1" },
                { name: "inside", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "≤", right: "1", result: "true", verdict: "match", verdictText: "inside" },
          ],
        },
        {
          title: "P2: 9 + 0 = 9 > 1 → outside",
          body:
            "`P2 = (5, 3)`: `dx = 3`, `dy = 0`, so `dx² + dy² = 9 + 0 = 9`.\n\n`9 <= 1` is false - skipped, `inside` stays 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "out", "2,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "dx² + dy²", value: "9 + 0 = 9" },
                { name: "r²", value: "1" },
                { name: "inside", value: "2" },
              ],
            },
            { kind: "calc", left: "9", op: "≤", right: "1", result: "false", verdict: "too-big", verdictText: "9 > 1 → outside" },
          ],
        },
        {
          title: "P3: 0 + 1 = 1 ≤ 1 → inside",
          body:
            "`P3 = (2, 2)`: `dx = 0`, `dy = -1`, so `0 + 1 = 1 <= 1` - inside.\n\n`inside` becomes 3; query 0 is finished.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "out", "2,1": "out", "3,0": "found", "3,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "dx² + dy²", value: "0 + 1 = 1" },
                { name: "r²", value: "1" },
                { name: "inside", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "≤", right: "1", result: "true", verdict: "match", verdictText: "inside" },
          ],
        },
        {
          title: "Store query 0: answer = [3]",
          body:
            "`answer.append(3)` records the count, then the outer loop moves on: `answer = [3]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [[2, 3, 1], [4, 3, 1], [1, 1, 2]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "inside", value: "3" },
                { name: "answer", value: "[3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query 1: r² = 1",
          body:
            "From centre `(4, 3)`: P0 = `9 + 0 = 9` ✗, P1 = `1 + 0 = 1` ✓, P2 = `1 + 0 = 1` ✓, P3 = `4 + 1 = 5` ✗.\n\nTwo points inside - note that 5 was rejected without ever computing √5. `answer` becomes `[3, 2]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [[2, 3, 1], [4, 3, 1], [1, 1, 2]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "out", "0,1": "out", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found", "3,0": "out", "3,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "P0", value: "9 ✗" },
                { name: "P1", value: "1 ✓" },
                { name: "P2", value: "1 ✓" },
                { name: "P3", value: "5 ✗" },
                { name: "answer", value: "[3, 2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query 2: r² = 4",
          body:
            "From centre `(1, 1)`: P0 = `0 + 4 = 4` ✓ (exactly r² - inside), P1 = `4 + 4 = 8` ✗, P2 = `16 + 4 = 20` ✗, P3 = `1 + 1 = 2` ✓.\n\nTwo points inside, so `answer` becomes `[3, 2, 2]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [[2, 3, 1], [4, 3, 1], [1, 1, 2]],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [3, 3], [5, 3], [2, 2]],
              states: { "0,0": "found", "0,1": "found", "1,0": "out", "1,1": "out", "2,0": "out", "2,1": "out", "3,0": "found", "3,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "P0", value: "4 ✓" },
                { name: "P1", value: "8 ✗" },
                { name: "P2", value: "20 ✗" },
                { name: "P3", value: "2 ✓" },
                { name: "answer", value: "[3, 2, 2]", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "≤", right: "4", result: "true", verdict: "match", verdictText: "P0 on the boundary counts" },
          ],
        },
        {
          title: "Return [3, 2, 2]",
          body:
            "Same double loop, same `O(q · n)` time, but every check is now exact integer arithmetic - no square roots, no float rounding.\n\nThis is the expected solution for the problem.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "[3, 2, 2]", sub: "O(q · n) integer checks · O(1) extra space" }],
        },
      ],
    },
  ],
};
