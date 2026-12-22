import type { Lesson } from "../../lib/types";

export const checkIfItIsAStraightLine: Lesson = {
  question: 1232,
  statement:
    "You are given an array `coordinates` where `coordinates[i] = [x, y]` is a point in the XY plane. Return `true` if all the points lie on one straight line, and `false` otherwise.",
  example: {
    input: "coordinates = [[1,2],[2,3],[3,4],[4,5],[5,6],[6,7]]",
    output: "true",
    explanation: "Every step adds (1, 1), so all six points sit on the line y = x + 1.",
  },
  tags: ["Array", "Math", "Geometry"],
  approaches: [
    {
      id: "every-triple",
      name: "Check every triple",
      tagline: "The most literal test: any three points must be collinear, so try them all.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        for k in range(j + 1, n):",
        "            area = (xj - xi) * (yk - yi) - (yj - yi) * (xk - xi)",
        "            if area != 0: return False",
        "return True",
      ],
      code: `def check_straight_line(coordinates):
    n = len(coordinates)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                xi, yi = coordinates[i]
                xj, yj = coordinates[j]
                xk, yk = coordinates[k]
                area = (xj - xi) * (yk - yi) - (yj - yi) * (xk - xi)
                if area != 0:
                    return False
    return True`,
      steps: [
        {
          title: "Pin the first triple",
          body:
            "Three points lie on one line exactly when the triangle they form has **zero area**. For points i, j, k that area is `(xj - xi) * (yk - yi) - (yj - yi) * (xk - xi)`.\n\nThe brute-force plan is to demand 0 for every triple. Start with `i = 0`, `j = 1`, `k = 2` - the first three points.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare", "2,0": "visited", "2,1": "visited" },
              caption: "row k = coordinates[k] = [x, y]",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "1" },
                { name: "k", value: "2" },
                { name: "n", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Area of points 0, 1, 2",
          body:
            "Read the triple: `(xi, yi) = (1, 2)`, `(xj, yj) = (2, 3)`, `(xk, yk) = (3, 4)`.\n\nFirst the four differences, then the two products, then their difference - compute each piece separately.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare", "2,0": "visited", "2,1": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "xj − xi", value: "2 − 1 = 1" },
                { name: "yk − yi", value: "4 − 2 = 2" },
                { name: "yj − yi", value: "3 − 2 = 1" },
                { name: "xk − xi", value: "3 − 1 = 2" },
              ],
            },
            { kind: "calc", label: "first product", left: "1", op: "×", right: "2", result: "2" },
            { kind: "calc", label: "second product", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "calc",
              label: "area",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "area 0 → the three points are collinear",
            },
          ],
        },
        {
          title: "Area 0 → advance k",
          body:
            "The check `if area != 0` is false, so nothing is returned. `k` moves to 3 and the same `i`, `j` pair is tested against a new third point.\n\nWhen `k` runs out, `j` advances; when `j` runs out, `i` advances. The three nested loops drive that.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare", "2,0": "found", "2,1": "found", "3,0": "visited", "3,1": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "1" },
                { name: "k", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "A far-apart triple: 0, 2, 5",
          body:
            "Later in the loops the indices can be far apart: `i = 0`, `j = 2`, `k = 5` gives `(1, 2)`, `(3, 4)`, `(6, 7)`.\n\nThe numbers are bigger but the formula is identical: `(3 - 1) * (7 - 2) - (4 - 2) * (6 - 1)`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "active", "0,1": "active", "2,0": "compare", "2,1": "compare", "5,0": "visited", "5,1": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "xj − xi", value: "3 − 1 = 2" },
                { name: "yk − yi", value: "7 − 2 = 5" },
                { name: "yj − yi", value: "4 − 2 = 2" },
                { name: "xk − xi", value: "6 − 1 = 5" },
              ],
            },
            { kind: "calc", label: "first product", left: "2", op: "×", right: "5", result: "10" },
            { kind: "calc", label: "second product", left: "2", op: "×", right: "5", result: "10" },
            {
              kind: "calc",
              label: "area",
              left: "10",
              op: "−",
              right: "10",
              result: "0",
              verdict: "match",
              verdictText: "still collinear",
            },
          ],
        },
        {
          title: "No triple failed",
          body:
            "With `n = 6` there are `C(6, 3) = 20` triples, and every one of them produced area 0 - the early `return False` never fired.\n\nThat is also the weakness: 20 checks here, but 161,700 triples for n = 100.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found", "3,0": "found", "3,1": "found", "4,0": "found", "4,1": "found", "5,0": "found", "5,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "triples checked", value: "20" },
                { name: "failures", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every triple was collinear, so all six points lie on a single line. The loops finish and the function returns `True`.",
          pseudoLine: 6,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Where it fails",
            text:
              "For the second sample [[1,1],[2,2],[3,4],...] the triple (0, 1, 2) gives area (2-1)*(4-1) - (2-1)*(3-1) = 3 - 2 = 1. The early return fires on the very first triple.",
          },
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found", "3,0": "found", "3,1": "found", "4,0": "found", "4,1": "found", "5,0": "found", "5,1": "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "all points on y = x + 1" },
          ],
        },
      ],
    },
    {
      id: "consecutive-slopes",
      name: "Compare consecutive slopes",
      tagline: "Each little segment must have the same slope as the first - compare them cross-multiplied, without dividing.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dx0, dy0 = x1 - x0, y1 - y0      # slope of the first segment",
        "for i in 1..n-2:",
        "    dx, dy = x[i+1] - x[i], y[i+1] - y[i]",
        "    if dy * dx0 != dy0 * dx: return False",
        "return True",
      ],
      code: `def check_straight_line(coordinates):
    dx0 = coordinates[1][0] - coordinates[0][0]
    dy0 = coordinates[1][1] - coordinates[0][1]
    for i in range(1, len(coordinates) - 1):
        dx = coordinates[i + 1][0] - coordinates[i][0]
        dy = coordinates[i + 1][1] - coordinates[i][1]
        if dy * dx0 != dy0 * dx:
            return False
    return True`,
      steps: [
        {
          title: "The first segment sets the slope",
          body:
            "A polyline is straight when every step has the same slope `dy / dx`. Take the first segment `(1, 2) → (2, 3)` as the reference.\n\nStore it as a pair `(dx0, dy0)` instead of a fraction: no division means no rounding, and a vertical line (`dx = 0`) cannot crash us.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare" },
              caption: "the reference segment is rows 0 → 1",
            },
            { kind: "calc", label: "dx0 = x1 − x0", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "dy0 = y1 − y0", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "dx0", value: "1" },
                { name: "dy0", value: "1" },
                { name: "slope", value: "1/1" },
              ],
            },
          ],
        },
        {
          title: "Next segment: 1 → 2",
          body:
            "`i = 1`, so the segment is `coordinates[1] → coordinates[2]` = `(2, 3) → (3, 4)`.\n\nCompute its deltas the same way: `dx = 3 - 2 = 1`, `dy = 4 - 3 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "1,0": "active", "1,1": "active", "2,0": "compare", "2,1": "compare" },
            },
            { kind: "calc", label: "dx = x2 − x1", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "dy = y2 − y1", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "dx", value: "1" },
                { name: "dy", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Cross-multiply: 1 × 1 vs 1 × 1",
          body:
            "Comparing `dy / dx` with `dy0 / dx0` by dividing is fragile. Multiply instead: `dy * dx0` versus `dy0 * dx`.\n\n`1 * 1 = 1` on both sides - equal, so this segment continues the same line and nothing is returned.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "active", "2,1": "active" },
            },
            {
              kind: "calc",
              label: "dy · dx0",
              left: "1",
              op: "×",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "both sides equal 1 → same slope",
            },
            { kind: "calc", label: "dy0 · dx", left: "1", op: "×", right: "1", result: "1" },
          ],
        },
        {
          title: "Last segment: 4 → 5",
          body:
            "The loop repeats for every `i`. At the very end `i = 4`, the segment `(5, 6) → (6, 7)`.\n\nIts deltas: `dx = 6 - 5 = 1`, `dy = 7 - 6 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "4,0": "active", "4,1": "active", "5,0": "compare", "5,1": "compare", "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted", "2,0": "muted", "2,1": "muted", "3,0": "muted", "3,1": "muted" },
            },
            { kind: "calc", label: "dx = x5 − x4", left: "6", op: "−", right: "5", result: "1" },
            { kind: "calc", label: "dy = y5 − y4", left: "7", op: "−", right: "6", result: "1" },
          ],
        },
        {
          title: "Compare the last one too",
          body:
            "Cross-multiplied: `1 * 1 = 1` versus `1 * 1 = 1` - equal again, so the loop finishes without a `return False`.\n\nEvery segment had slope 1/1, i.e. the same direction.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "4,0": "active", "4,1": "active", "5,0": "compare", "5,1": "compare" },
            },
            {
              kind: "calc",
              label: "dy · dx0",
              left: "1",
              op: "×",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "equal → keep going",
            },
            { kind: "calc", label: "dy0 · dx", left: "1", op: "×", right: "1", result: "1" },
          ],
        },
        {
          title: "Return True",
          body:
            "All n - 1 segments agreed with the first one, so the points are collinear. One pass, constant extra space.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found", "3,0": "found", "3,1": "found", "4,0": "found", "4,1": "found", "5,0": "found", "5,1": "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "every segment has slope 1/1" },
          ],
        },
      ],
    },
    {
      id: "anchor-cross-product",
      name: "Anchor + cross product",
      tagline: "Fix the direction from the first two points, then require every other point to have zero cross product with it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "(x0, y0) = coordinates[0]",
        "(x1, y1) = coordinates[1]",
        "dx, dy = x1 - x0, y1 - y0",
        "for k in 2..n-1:",
        "    (xk, yk) = coordinates[k]",
        "    cross = dx * (yk - y0) - dy * (xk - x0)",
        "    if cross != 0: return False",
        "return True",
      ],
      code: `def check_straight_line(coordinates):
    x0, y0 = coordinates[0]
    x1, y1 = coordinates[1]
    dx, dy = x1 - x0, y1 - y0
    for k in range(2, len(coordinates)):
        xk, yk = coordinates[k]
        cross = dx * (yk - y0) - dy * (xk - x0)
        if cross != 0:
            return False
    return True`,
      steps: [
        {
          title: "Anchor at point 0, direction from point 1",
          body:
            "Instead of re-measuring every segment, fix a **direction vector** once: `dx = x1 - x0`, `dy = y1 - y0`.\n\nAny point k is on the line through points 0 and 1 exactly when the vector from 0 to k is parallel to `(dx, dy)` - and that is tested by a cross product equal to zero.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "compare", "1,1": "compare" },
              caption: "anchor = row 0 · direction = row 1 − row 0",
            },
            { kind: "calc", label: "dx = x1 − x0", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "dy = y1 − y0", left: "3", op: "−", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "dx", value: "1" },
                { name: "dy", value: "1" },
              ],
            },
          ],
        },
        {
          title: "k = 2: cross = 1 × 2 − 1 × 2",
          body:
            "For point `(3, 4)`: `yk - y0 = 4 - 2 = 2` and `xk - x0 = 3 - 1 = 2`.\n\nPut those into the cross product: `dx * (yk - y0) = 1 * 2 = 2`, `dy * (xk - x0) = 1 * 2 = 2`, so `cross = 2 - 2 = 0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "active", "0,1": "active", "2,0": "visited", "2,1": "visited" },
            },
            { kind: "calc", label: "yk − y0", left: "4", op: "−", right: "2", result: "2" },
            { kind: "calc", label: "xk − x0", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "dx · (yk − y0)", left: "1", op: "×", right: "2", result: "2" },
            { kind: "calc", label: "dy · (xk − x0)", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "Cross 0 → point 2 is on the line",
          body:
            "`cross = 2 - 2 = 0` means the two vectors are parallel: point 2 lies on the same line as points 0 and 1.\n\nThe check `if cross != 0` is false, so the loop continues with `k = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "active", "0,1": "active", "2,0": "found", "2,1": "found", "3,0": "visited", "3,1": "visited" },
            },
            {
              kind: "calc",
              label: "cross",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "parallel → on the line",
            },
            { kind: "vars", items: [{ name: "k", value: "3", state: "active" }] },
          ],
        },
        {
          title: "k = 3: cross = 1 × 3 − 1 × 3",
          body:
            "Next point `(4, 5)`: `yk - y0 = 5 - 2 = 3`, `xk - x0 = 4 - 1 = 3`.\n\n`1 * 3 = 3` and `1 * 3 = 3`, so `cross = 3 - 3 = 0` again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "active", "0,1": "active", "2,0": "found", "2,1": "found", "3,0": "visited", "3,1": "visited" },
            },
            { kind: "calc", label: "yk − y0", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", label: "xk − x0", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", label: "cross", left: "3", op: "−", right: "3", result: "0", verdict: "match", verdictText: "parallel → on the line" },
          ],
        },
        {
          title: "k = 5: the last point",
          body:
            "The final point `(6, 7)`: `7 - 2 = 5` and `6 - 1 = 5`.\n\n`1 * 5 = 5` and `1 * 5 = 5`, so `cross = 5 - 5 = 0`. The loop then ends.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "active", "0,1": "active", "2,0": "found", "2,1": "found", "3,0": "found", "3,1": "found", "5,0": "visited", "5,1": "visited" },
            },
            { kind: "calc", label: "yk − y0", left: "7", op: "−", right: "2", result: "5" },
            { kind: "calc", label: "xk − x0", left: "6", op: "−", right: "1", result: "5" },
            { kind: "calc", label: "cross", left: "5", op: "−", right: "5", result: "0", verdict: "match", verdictText: "parallel → on the line" },
          ],
        },
        {
          title: "Return True",
          body:
            "Every point passed the cross-product test, so the whole set is collinear. This is O(n) time with only the anchor and direction stored.",
          pseudoLine: 8,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "One off-line point is enough",
            text:
              "In the second sample the point (3, 4) gives cross = 1*(4-1) - 1*(3-1) = 3 - 2 = 1 ≠ 0, so the function returns False immediately.",
          },
          visual: [
            {
              kind: "matrix",
              label: "coordinates",
              rows: [
                [1, 2],
                [2, 3],
                [3, 4],
                [4, 5],
                [5, 6],
                [6, 7],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "2,0": "found", "2,1": "found", "3,0": "found", "3,1": "found", "4,0": "found", "4,1": "found", "5,0": "found", "5,1": "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
