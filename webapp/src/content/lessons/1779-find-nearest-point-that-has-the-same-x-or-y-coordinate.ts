import type { Lesson } from "../../lib/types";

const points = ["(1, 2)", "(3, 1)", "(2, 4)", "(2, 3)", "(4, 4)"];

export const findNearestPointWithSameXY: Lesson = {
  question: 1779,
  statement:
    "You are given `points`, where `points[i] = [xi, yi]` is a point on the X-Y plane, and your location `(x, y)`. A point is valid if it shares your x-coordinate or your y-coordinate. Return the index of the valid point with the smallest Manhattan distance to you - the smallest index on a tie - or `-1` if no point is valid.",
  example: {
    input: "points = [[1,2],[3,1],[2,4],[2,3],[4,4]], x = 3, y = 1",
    output: "1",
    explanation:
      "Point 1 is (3, 1): it shares both coordinates with the location, so its distance is 0. No other point shares x = 3 or y = 1.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "collect-and-sort",
      name: "Collect all valid points, then sort",
      tagline: "Store (distance, index) for every valid point and let tuple sorting pick the winner.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "candidates = []                # (distance, index) pairs",
        "for i, (px, py) in enumerate(points):",
        "    if px == x or py == y:      # shares a coordinate",
        "        d = abs(x - px) + abs(y - py)",
        "        candidates.append((d, i))",
        "if not candidates:",
        "    return -1",
        "candidates.sort()",
        "return candidates[0][1]",
      ],
      code: `def nearest_valid_point(x, y, points):
    candidates = []
    for i, (px, py) in enumerate(points):
        if px == x or py == y:
            d = abs(x - px) + abs(y - py)
            candidates.append((d, i))
    if not candidates:
        return -1
    candidates.sort()
    return candidates[0][1]`,
      steps: [
        {
          title: "Location (3, 1), empty candidate list",
          body:
            "A point `(px, py)` is **valid** when it shares a coordinate with our location: `px == x` or `py == y`. Here `x = 3` and `y = 1`.\n\nWe will walk the points once and collect a `(distance, index)` pair for each valid one. Sorting those pairs at the end will do the choosing for us.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "points", values: points },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "y", value: "1" },
              ],
            },
            { kind: "hash", label: "candidates (d, i)", entries: [], emptyHint: "nothing collected yet" },
          ],
        },
        {
          title: "Point 0: (1, 2) shares nothing",
          body:
            "Compare each coordinate with the location: `1 == 3` is False and `2 == 1` is False. The test is an **or**, and both sides are False, so point 0 is not valid.\n\nNothing is appended.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "1 == 3", value: "False" },
                { name: "2 == 1", value: "False" },
                { name: "valid", value: "False", state: "muted" },
              ],
            },
            { kind: "hash", label: "candidates (d, i)", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "Point 1: (3, 1) shares x",
          body:
            "`3 == 3` is True - and one True is enough for an **or**, so point 1 is valid. (Its y also matches, but the check does not care once x matches.)",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "3 == 3", value: "True" },
                { name: "valid", value: "True", state: "found" },
              ],
            },
            { kind: "hash", label: "candidates (d, i)", entries: [], emptyHint: "not appended yet" },
          ],
        },
        {
          title: "Distance: 0 + 0 = 0",
          body:
            "For a valid point, measure the Manhattan distance `|x - px| + |y - py|`.\n\nBoth gaps are zero - the point sits exactly on the location - so `d = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "x gap", left: "3", op: "−", right: "3", result: "0" },
            { kind: "calc", label: "y gap", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "d", left: "0", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "Append (0, 1)",
          body:
            "Push the pair `(d, i) = (0, 1)` onto the candidate list. The distance is stored next to the index that produced it - that pairing is exactly what makes the later sort work.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "candidates (d, i)", entries: [{ key: "d = 0", value: "i = 1", state: "new" }] },
          ],
        },
        {
          title: "Points 2-4: still no shared coordinate",
          body:
            "`(2, 4)`: 2 ≠ 3 and 4 ≠ 1. `(2, 3)`: 2 ≠ 3 and 3 ≠ 1. `(4, 4)`: 4 ≠ 3 and 4 ≠ 1.\n\nAll three are skipped, so the candidate list stays `[(0, 1)]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "out" },
            },
            { kind: "hash", label: "candidates (d, i)", entries: [{ key: "d = 0", value: "i = 1" }] },
          ],
        },
        {
          title: "The list is not empty",
          body:
            "`if not candidates` evaluates to False because one pair is stored, so `return -1` is skipped.\n\nHad every point been invalid, the list would still be empty and -1 would be returned right here.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "candidates (d, i)", entries: [{ key: "d = 0", value: "i = 1" }] },
            {
              kind: "vars",
              items: [
                { name: "not candidates", value: "False", state: "muted" },
                { name: "return -1?", value: "skipped" },
              ],
            },
          ],
        },
        {
          title: "Sort by distance, then index",
          body:
            "Tuples compare lexicographically: smallest distance first, and on equal distances the smaller index first. That single rule encodes both requirements of the problem.\n\nWith one pair nothing moves - but `[(2, 4), (2, 1)]` would become `[(2, 1), (2, 4)]`.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why tuple sorting is enough",
            text: "Python compares element by element: distance decides first, index breaks the tie. No custom key function is needed.",
          },
          visual: [
            { kind: "hash", label: "sorted candidates (d, i)", entries: [{ key: "d = 0", value: "i = 1", state: "found" }] },
          ],
        },
        {
          title: "Return the index: 1",
          body:
            "`candidates[0]` is `(0, 1)`, and `[1]` takes the index out of the pair. Point 1 is the nearest valid point.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 1: "found" },
              pointers: [{ name: "answer", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "1", sub: "(3, 1) at distance 0" },
          ],
        },
      ],
    },
    {
      id: "two-passes",
      name: "Two passes: min distance, then first index",
      tagline: "Pass 1 keeps only the smallest distance; pass 2 stops at the first point that achieves it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = inf",
        "for px, py in points:                   # pass 1: smallest distance",
        "    if px == x or py == y:",
        "        best = min(best, abs(x - px) + abs(y - py))",
        "if best == inf:",
        "    return -1",
        "for i, (px, py) in enumerate(points):   # pass 2: first index",
        "    if (px == x or py == y) and abs(x - px) + abs(y - py) == best:",
        "        return i",
      ],
      code: `def nearest_valid_point(x, y, points):
    best = float("inf")
    for px, py in points:
        if px == x or py == y:
            best = min(best, abs(x - px) + abs(y - py))
    if best == float("inf"):
        return -1
    for i, (px, py) in enumerate(points):
        if (px == x or py == y) and abs(x - px) + abs(y - py) == best:
            return i`,
      steps: [
        {
          title: "One number to track: best = inf",
          body:
            "No list this time. `best` starts at infinity, meaning “no valid point seen yet”, and every valid point will try to lower it.\n\nThe first pass only answers **what is the smallest distance** - it deliberately forgets which point produced it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "points", values: points },
            { kind: "vars", items: [{ name: "x", value: "3" }, { name: "y", value: "1" }, { name: "best", value: "inf" }] },
          ],
        },
        {
          title: "Point 0 is invalid",
          body:
            "`(1, 2)` shares nothing with `(3, 1)` - `1 == 3` and `2 == 1` are both False. The if body is skipped, so `best` stays at infinity.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: "inf" }] },
          ],
        },
        {
          title: "Point 1: min(inf, 0) = 0",
          body:
            "`(3, 1)` is valid. Its distance is `|3 - 3| + |1 - 1| = 0`, and `min(inf, 0)` lowers `best` to 0.\n\nDistance first, then the minimum - nothing is decided before it is computed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "distance", left: "|3 − 3|", op: "+", right: "|1 − 1|", result: "0" },
            { kind: "vars", items: [{ name: "best", value: "min(inf, 0) = 0", state: "new" }] },
          ],
        },
        {
          title: "Points 2-4 leave best at 0",
          body:
            "`(2, 4)`, `(2, 3)` and `(4, 4)` all fail the validity test, so none of them reaches the `min`. Pass 1 ends with `best = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "out" },
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "best == inf is False",
          body:
            "The guard checks whether any valid point existed. Since `0 == inf` is False, we do not return -1 and move on to the second pass.\n\nThis guard is what handles the “no valid point” case without a list.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "==", right: "inf", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Pass 2, point 0: no match",
          body:
            "Now re-scan to find **which** point gave distance 0. Point 0 is invalid, so the condition short-circuits on the first half and i = 0 is passed over.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "valid", value: "False", state: "muted" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Point 1: valid and 0 == 0",
          body:
            "`(3, 1)` is valid, and its distance `0` equals `best`. Both halves of the condition are True.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "distance equals best" },
          ],
        },
        {
          title: "Return i = 1",
          body:
            "The first point that matches the minimum distance is returned: index 1. Two linear passes, one integer - O(n) time and O(1) space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 1: "found" },
              pointers: [{ name: "answer", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "1", sub: "first index at the minimum distance" },
          ],
        },
      ],
    },
    {
      id: "single-scan",
      name: "Single scan",
      tagline: "One pass: compute the distance, and keep it only if it strictly beats the best so far.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best_dist, best_idx = inf, -1",
        "for i, (px, py) in enumerate(points):",
        "    if px != x and py != y:",
        "        continue                  # not a valid point",
        "    d = abs(x - px) + abs(y - py)",
        "    if d < best_dist:             # strict < keeps the earliest index",
        "        best_dist, best_idx = d, i",
        "return best_idx",
      ],
      code: `def nearest_valid_point(x, y, points):
    best_dist, best_idx = float("inf"), -1
    for i, (px, py) in enumerate(points):
        if px != x and py != y:
            continue
        d = abs(x - px) + abs(y - py)
        if d < best_dist:
            best_dist, best_idx = d, i
    return best_idx`,
      steps: [
        {
          title: "Best distance inf, best index -1",
          body:
            "The two passes are about to be merged: `best_dist` remembers the smallest distance, `best_idx` the index that produced it. Both start as “nothing found”.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "points", values: points },
            {
              kind: "vars",
              items: [
                { name: "best_dist", value: "inf" },
                { name: "best_idx", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "Point 0: no coordinate matches",
          body:
            "The validity check is inverted here: `px != x and py != y` is `1 != 3` and `2 != 1` - both True - so the point is invalid and `continue` jumps to the next i.\n\nNothing is computed for invalid points.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "The reference's compact test",
            text: "The reference solution computes dx = x - px, dy = y - py and checks dx * dy == 0 - a product is zero exactly when one factor is zero, i.e. when one coordinate matches.",
          },
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "1 != 3", value: "True" },
                { name: "2 != 1", value: "True" },
                { name: "skip?", value: "True", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Point 1: 3 != 3 is False",
          body:
            "For `(3, 1)`: `3 != 3` is False. The condition needs **both** sides True, so it fails - this point is not skipped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3", op: "!=", right: "3", result: "False" },
          ],
        },
        {
          title: "Distance: 0 + 0 = 0",
          body:
            "Compute the Manhattan distance for the valid point: `|3 - 3| + |1 - 1| = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "d", left: "|3 − 3|", op: "+", right: "|1 − 1|", result: "0" },
          ],
        },
        {
          title: "0 < inf is True",
          body:
            "Compare the new distance with the best: `0 < inf` is True, so this point becomes the new champion.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0", op: "<", right: "inf", result: "True", verdict: "match", verdictText: "a new best" },
            {
              kind: "vars",
              items: [
                { name: "best_dist", value: "inf" },
                { name: "best_idx", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "Update: best = (0, 1)",
          body:
            "Assign both values at once: `best_dist = 0` and `best_idx = 1`. From now on only a **strictly smaller** distance can replace them.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Strict < is the tie-break",
            text: "With <= a later point at the same distance would overwrite the earlier index. Strict < keeps the first one, exactly as the problem asks.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best_dist", value: "0", state: "found" },
                { name: "best_idx", value: "1", state: "found" },
              ],
            },
            { kind: "hash", label: "champion", entries: [{ key: "d = 0", value: "i = 1", state: "found" }] },
          ],
        },
        {
          title: "Points 2-4 are skipped too",
          body:
            "`(2, 4)`, `(2, 3)` and `(4, 4)` share no coordinate with `(3, 1)`, so each one hits `continue`. The champion pair is untouched.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "best_dist", value: "0" },
                { name: "best_idx", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return best_idx = 1",
          body:
            "The loop ends and the champion index is returned. Every point was visited once, and only two integers were kept - the optimal O(n) time and O(1) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: points,
              states: { 1: "found" },
              pointers: [{ name: "answer", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
