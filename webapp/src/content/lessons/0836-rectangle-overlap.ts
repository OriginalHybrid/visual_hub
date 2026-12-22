import type { Lesson } from "../../lib/types";

export const rectangleOverlap: Lesson = {
  question: 836,
  statement:
    "Two axis-aligned rectangles are given as `[x1, y1, x2, y2]`, where `(x1, y1)` is the bottom-left corner and `(x2, y2)` is the top-right. Return `true` if the rectangles overlap with positive area, `false` otherwise - touching edges alone do not count.",
  example: {
    input: "rec1 = [0,0,2,2], rec2 = [1,1,3,3]",
    output: "True",
    explanation:
      "They share the 1 × 1 square between (1,1) and (2,2). By contrast rec1 = [0,0,1,1] and rec2 = [1,0,2,1] only touch at x = 1 → False.",
  },
  tags: ["Math", "Geometry"],
  approaches: [
    {
      id: "rule-out-separation",
      name: "Rule out the four separations",
      tagline: "Two rectangles miss each other only if one sits fully left/right or below/above the other.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if rec1[0] >= rec2[2] or rec2[0] >= rec1[2]:   # separated on x",
        "    return False",
        "if rec1[1] >= rec2[3] or rec2[1] >= rec1[3]:   # separated on y",
        "    return False",
        "return True",
      ],
      code: `def is_rectangle_overlap(rec1, rec2):
    if rec1[0] >= rec2[2] or rec2[0] >= rec1[2]:
        return False
    if rec1[1] >= rec2[3] or rec2[1] >= rec1[3]:
        return False
    return True`,
      steps: [
        {
          title: "Two intervals per axis",
          body:
            "A rectangle is just two intervals: `[x1, x2)` on the x-axis and `[y1, y2)` on the y-axis. Two rectangles overlap exactly when **both** intervals overlap.\n\nThe grid shows rec1 (A) and rec2 (B) - x grows right, y grows up.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "·", "·", "·"],
                ["·", "B", "B", "·"],
                ["A", "AB", "B", "·"],
                ["A", "A", "·", "·"],
              ],
              caption: "x grows right, y grows up · A = rec1, B = rec2",
            },
            {
              kind: "array",
              label: "rec1",
              values: [0, 0, 2, 2],
              indexLabels: ["x1", "y1", "x2", "y2"],
            },
            {
              kind: "array",
              label: "rec2",
              values: [1, 1, 3, 3],
              indexLabels: ["x1", "y1", "x2", "y2"],
            },
          ],
        },
        {
          title: "Check the x-axis first",
          body:
            "The x-intervals are `[0, 2)` and `[1, 3)`. They are separated only if one starts at or after the other ends - so evaluate both comparisons.\n\n`0 >= 3` is False and `1 >= 2` is False: neither fires.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "·", "·", "·"],
                ["·", "B", "B", "·"],
                ["A", "AB", "B", "·"],
                ["A", "A", "·", "·"],
              ],
              states: { "0,1": "active", "1,1": "active", "2,1": "active", "3,1": "active" },
              caption: "shared x range [1, 2) is column 1",
            },
            { kind: "calc", left: "0", op: ">=", right: "3", result: "False" },
            { kind: "calc", left: "1", op: ">=", right: "2", result: "False" },
          ],
        },
        {
          title: "Then the y-axis",
          body:
            "Same test on y: `[0, 2)` versus `[1, 3)`.\n\n`0 >= 3` is False and `1 >= 2` is False - again no separation, so the shared y range is `[1, 2)`, row 2 of the grid.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "·", "·", "·"],
                ["·", "B", "B", "·"],
                ["A", "AB", "B", "·"],
                ["A", "A", "·", "·"],
              ],
              states: { "2,0": "active", "2,1": "found", "2,2": "active", "2,3": "active" },
              caption: "shared y range [1, 2) is row 2",
            },
            { kind: "calc", left: "0", op: ">=", right: "3", result: "False" },
            { kind: "calc", left: "1", op: ">=", right: "2", result: "False" },
          ],
        },
        {
          title: "Touching edges: the check fires",
          body:
            "Why `>=` and not `>`? Take rec1 = [0,0,1,1] and rec2 = [1,0,2,1] - they share the edge `x = 1` but no area.\n\n`rec2[0] >= rec1[2]` is `1 >= 1` = True, so the first `if` returns False. A shared edge has zero width and is not an overlap.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "warn",
            title: "Equality means touching",
            text: "With > instead of >= these rectangles would be reported as overlapping. Equality is exactly the zero-area case.",
          },
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["A", "B", "·"],
                ["A", "B", "·"],
              ],
              caption: "rec1 = [0,0,1,1], rec2 = [1,0,2,1] · only the edge x = 1 is shared",
            },
            {
              kind: "array",
              label: "rec1",
              values: [0, 0, 1, 1],
              indexLabels: ["x1", "y1", "x2", "y2"],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "rec2",
              values: [1, 0, 2, 1],
              indexLabels: ["x1", "y1", "x2", "y2"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "1", op: ">=", right: "1", result: "True", verdict: "match", verdictText: "separated → return False" },
          ],
        },
        {
          title: "No separation → return True",
          body:
            "For our example no check ever fired: the rectangles share x in `[1, 2)` and y in `[1, 2)` - a real 1 × 1 area. Both `if`s fall through.\n\nSo the function returns True.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "·", "·", "·"],
                ["·", "B", "B", "·"],
                ["A", "AB", "B", "·"],
                ["A", "A", "·", "·"],
              ],
              states: { "2,1": "found" },
              caption: "the intersection is the single cell (1, 1)",
            },
            { kind: "answer", label: "return", value: "True", sub: "no separating axis" },
          ],
        },
      ],
    },
    {
      id: "overlap-width-height",
      name: "Overlap width and height",
      tagline: "Compute the intersection rectangle directly: its width and height must both be positive.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "width = min(rec1[2], rec2[2]) - max(rec1[0], rec2[0])",
        "height = min(rec1[3], rec2[3]) - max(rec1[1], rec2[1])",
        "return width > 0 and height > 0",
      ],
      code: `def is_rectangle_overlap(rec1, rec2):
    width = min(rec1[2], rec2[2]) - max(rec1[0], rec2[0])
    height = min(rec1[3], rec2[3]) - max(rec1[1], rec2[1])
    return width > 0 and height > 0`,
      steps: [
        {
          title: "Width of the intersection",
          body:
            "If the x-intervals overlap, their common part is `[max(lefts), min(rights))`. Here that is `[max(0, 1), min(2, 3)) = [1, 2)`.\n\nCompute the width: `min(2, 3) - max(0, 1) = 2 - 1 = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "·", "·", "·"],
                ["·", "B", "B", "·"],
                ["A", "AB", "B", "·"],
                ["A", "A", "·", "·"],
              ],
              states: { "0,1": "active", "1,1": "active", "2,1": "active", "3,1": "active" },
              caption: "the x-overlap is column 1",
            },
            {
              kind: "array",
              label: "right edges",
              values: [2, 3],
              indexLabels: ["rec1[2]", "rec2[2]"],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", label: "width", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Height of the intersection",
          body:
            "The same on y: `[max(0, 1), min(2, 3)) = [1, 2)`.\n\n`min(2, 3) - max(0, 1) = 2 - 1 = 1` - the intersection is 1 tall.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "·", "·", "·"],
                ["·", "B", "B", "·"],
                ["A", "AB", "B", "·"],
                ["A", "A", "·", "·"],
              ],
              states: { "2,0": "active", "2,1": "found", "2,2": "active", "2,3": "active" },
              caption: "the y-overlap is row 2",
            },
            {
              kind: "array",
              label: "top edges",
              values: [2, 3],
              indexLabels: ["rec1[3]", "rec2[3]"],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", label: "height", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Both positive → they overlap",
          body:
            "Width and height are now known: 1 and 1. The intersection has positive area only if **both** are greater than 0.\n\n`1 > 0` is True and `1 > 0` is True, so the result is True.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1", op: ">", right: "0", result: "True" },
            { kind: "calc", left: "1", op: ">", right: "0", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "width", value: "1" },
                { name: "height", value: "1" },
                { name: "result", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Touching case: width collapses to 0",
          body:
            "Apply it to rec1 = [0,0,1,1], rec2 = [1,0,2,1]: the x-intervals are `[0, 1)` and `[1, 2)`, so `min(1, 2) - max(0, 1) = 1 - 1`.\n\nCompute: `1 - 1 = 0`. Width 0 is not positive, so no overlap - even though the y-intervals agree completely.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["A", "B", "·"],
                ["A", "B", "·"],
              ],
              caption: "rec1 = [0,0,1,1], rec2 = [1,0,2,1]",
            },
            {
              kind: "calc",
              label: "width",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "too-small",
              verdictText: "width 0 → not an overlap",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "For the main example both dimensions are positive, so the rectangles overlap.\n\nFour values, four comparisons - O(1) time and O(1) space, with no case analysis to get wrong.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "plane",
              rows: [
                ["·", "·", "·", "·"],
                ["·", "B", "B", "·"],
                ["A", "AB", "B", "·"],
                ["A", "A", "·", "·"],
              ],
              states: { "2,1": "found" },
              caption: "intersection = (1,1) to (2,2)",
            },
            { kind: "answer", label: "return", value: "True", sub: "width 1 · height 1" },
          ],
        },
      ],
    },
  ],
};
