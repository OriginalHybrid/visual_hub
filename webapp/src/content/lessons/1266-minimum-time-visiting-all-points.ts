import type { Lesson } from "../../lib/types";

export const minimumTimeVisitingAllPoints: Lesson = {
  question: 1266,
  statement:
    "On an infinite 2D plane, you can move 1 unit in any of 8 directions (including diagonals) in one second. Given `points` in the order you must visit them, return the minimum time to visit them all.",
  example: {
    input: "points = [[1,1],[3,4],[-1,0]]",
    output: "7",
    explanation: "Segment 1 needs max(2,3) = 3s, segment 2 needs max(4,4) = 4s → 3 + 4 = 7.",
  },
  tags: ["Array", "Math", "Geometry"],
  approaches: [
    {
      id: "step-by-step",
      name: "Walk it step by step",
      tagline: "Move diagonally while both coordinates differ, then straight.",
      time: "O(distance)",
      space: "O(1)",
      pseudocode: [
        "time = 0",
        "for each consecutive pair (a, b):",
        "    while a != b:",
        "        if both coordinates differ: move diagonally",
        "        else: move straight",
        "        time += 1",
        "return time",
      ],
      code: `def min_time(points):
    time = 0
    for (x1, y1), (x2, y2) in zip(points, points[1:]):
        dx, dy = abs(x2 - x1), abs(y2 - y1)
        while dx and dy:      # both differ -> diagonal
            dx -= 1
            dy -= 1
            time += 1
        time += dx + dy     # remaining straight moves
    return time`,
      steps: [
        {
          title: "From (1,1) to (3,4)",
          body:
            "`dx = |3−1| = 2` and `dy = |4−1| = 3`. While **both** differ you can move diagonally - that costs one second but shrinks both.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "from", value: "(1,1)" }, { name: "to", value: "(3,4)" }, { name: "dx", value: "2", state: "active" }, { name: "dy", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Two diagonal steps",
          body: "After 2 diagonal moves: `dx = 0`, `dy = 1` - two seconds spent.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "min(2,3)", op: "=", right: "", result: "2", verdictText: "diagonal seconds" },
            { kind: "vars", items: [{ name: "dx", value: "0" }, { name: "dy", value: "1", state: "active" }, { name: "time", value: "2" }] },
          ],
        },
        {
          title: "One straight step → 3 seconds",
          body: "`dx` is 0, so the remaining 1 move is vertical: `3` seconds for the first segment.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2 + 1", op: "=", right: "", result: "3", verdictText: "segment 1" },
            { kind: "vars", items: [{ name: "time", value: "3", state: "active" }] },
          ],
        },
        {
          title: "From (3,4) to (−1,0): 4 more → 7",
          body:
            "`dx = 4`, `dy = 4` - every move can be diagonal, so exactly `max(4,4) = 4` seconds.\n\nTotal: `3 + 4 = 7`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "4", result: "7", verdict: "match", verdictText: "total time" },
            { kind: "answer", label: "return", value: "7" },
          ],
        },
      ],
    },
    {
      id: "chebyshev",
      name: "Chebyshev distance",
      tagline: "Each segment costs exactly max(|dx|, |dy|) - the whole walk collapses to a sum.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for each consecutive pair (a, b):",
        "    total += max(|ax - bx|, |ay - by|)",
        "return total",
      ],
      code: `def min_time(points):
    total = 0
    for (x1, y1), (x2, y2) in zip(points, points[1:]):
        total += max(abs(x2 - x1), abs(y2 - y1))
    return total`,
      steps: [
        {
          title: "Why max?",
          body:
            "In one second you can change each coordinate by at most 1. So you need **at least** `max(|dx|, |dy|)` seconds - and moving diagonally whenever both differ achieves exactly that.\n\nLower bound = upper bound, so it is the minimum.",
          pseudoLine: 3,
          codeLine: 4,
          note: { kind: "tip", title: "Chebyshev metric", text: "max(|dx|, |dy|) is the 'king-move' distance - Manhattan is |dx| + |dy|." },
          visual: [
            { kind: "calc", left: "max(2,3)", op: "=", right: "", result: "3", verdictText: "segment 1" },
            { kind: "calc", left: "max(4,4)", op: "=", right: "", result: "4", verdictText: "segment 2" },
          ],
        },
        {
          title: "Sum the segments",
          body: "`3 + 4 = 7`. One pass over the points, constant extra space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "points", values: ["(1,1)", "(3,4)", "(-1,0)"], states: { 0: "visited", 1: "visited", 2: "visited" } },
            { kind: "answer", label: "return", value: "7" },
          ],
        },
        {
          title: "Why not Manhattan?",
          body:
            "Manhattan distance (|dx| + |dy| = 7 for the whole trip) would assume you cannot move diagonally. Since diagonals are allowed, each segment shrinks to its larger coordinate - 7 total instead of 11.",
          pseudoLine: 3,
          codeLine: 4,
          note: { kind: "notice", title: "Same walk, cheaper", text: "Every diagonal move does the work of a horizontal + vertical move at once." },
          visual: [
            { kind: "calc", left: "|2|+|3|", op: "→", right: "max(2,3)", result: "5 → 3", verdictText: "segment 1" },
            { kind: "calc", left: "|4|+|4|", op: "→", right: "max(4,4)", result: "8 → 4", verdictText: "segment 2" },
          ],
        },
      ],
    },
  ],
};
