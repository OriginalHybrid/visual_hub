import type { Lesson } from "../../lib/types";

export const rectangleArea: Lesson = {
  question: 223,
  statement:
    "Given the coordinates of two axis-aligned rectangles - `(ax1, ay1)` is the bottom-left corner of the first and `(ax2, ay2)` its top-right, and likewise `(bx1, by1)`/`(bx2, by2)` for the second - return the total area covered by them. Where the rectangles overlap, the shared region must be counted only once.",
  example: {
    input: "ax1 = -3, ay1 = 0, ax2 = 3, ay2 = 4, bx1 = 0, by1 = -1, bx2 = 9, by2 = 2",
    output: "45",
    explanation: "A covers 6 × 4 = 24 and B covers 9 × 3 = 27; they share 3 × 2 = 6, so 24 + 27 − 6 = 45.",
  },
  tags: ["Math", "Geometry"],
  approaches: [
    {
      id: "branch-on-overlap",
      name: "Branch on overlap",
      tagline: "Add both areas, test whether the rectangles miss each other, and if not subtract the shared region.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "area_a = (ax2 - ax1) * (ay2 - ay1)",
        "area_b = (bx2 - bx1) * (by2 - by1)",
        "total = area_a + area_b",
        "if ax2 <= bx1 or bx2 <= ax1:",
        "    return total              # no horizontal overlap",
        "if ay2 <= by1 or by2 <= ay1:",
        "    return total              # no vertical overlap",
        "w = min(ax2, bx2) - max(ax1, bx1)",
        "h = min(ay2, by2) - max(ay1, by1)",
        "return total - w * h",
      ],
      code: `def compute_area(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2):
    area_a = (ax2 - ax1) * (ay2 - ay1)
    area_b = (bx2 - bx1) * (by2 - by1)
    total = area_a + area_b
    if ax2 <= bx1 or bx2 <= ax1:
        return total
    if ay2 <= by1 or by2 <= ay1:
        return total
    w = min(ax2, bx2) - max(ax1, bx1)
    h = min(ay2, by2) - max(ay1, by1)
    return total - w * h`,
      steps: [
        {
          title: "Area of A: 6 × 4",
          body:
            "Each rectangle's area is just width × height. A spans x from `-3` to `3`, so its width is `3 - (-3) = 6`, and y from `0` to `4`, so its height is 4.\n\nMultiply them: A alone covers 24.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              label: "rectangle A",
              items: [
                { name: "ax1", value: "-3" },
                { name: "ay1", value: "0" },
                { name: "ax2", value: "3" },
                { name: "ay2", value: "4" },
              ],
            },
            { kind: "calc", label: "area A = (ax2 − ax1) × (ay2 − ay1)", left: "6", op: "×", right: "4", result: "24" },
          ],
        },
        {
          title: "Area of B: 9 × 3",
          body:
            "Same recipe for B: x runs from `0` to `9` (width 9) and y from `-1` to `2` (height 3).\n\nB alone covers 27.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "rectangle B",
              items: [
                { name: "bx1", value: "0" },
                { name: "by1", value: "-1" },
                { name: "bx2", value: "9" },
                { name: "by2", value: "2" },
              ],
            },
            { kind: "calc", label: "area B = (bx2 − bx1) × (by2 − by1)", left: "9", op: "×", right: "3", result: "27" },
          ],
        },
        {
          title: "Sum: 24 + 27 = 51",
          body:
            "Adding the two areas always over-counts: every point inside both rectangles is included twice, once from A and once from B.\n\nSo 51 is an upper bound - we still owe one subtraction of the shared region.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "24", op: "+", right: "27", result: "51", verdictText: "shared region counted twice" },
            { kind: "vars", items: [{ name: "overlap", value: "still to subtract", state: "active" }] },
          ],
        },
        {
          title: "Do the x ranges overlap?",
          body:
            "The rectangles are horizontally disjoint only if A ends before B starts (`ax2 <= bx1`) or B ends before A starts (`bx2 <= ax1`).\n\nBoth comparisons are False, so the x ranges do overlap and the first early return is skipped.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "A ends before B starts in x?", left: "3", op: "≤", right: "0", result: "False" },
            { kind: "calc", label: "B ends before A starts in x?", left: "9", op: "≤", right: "−3", result: "False" },
            { kind: "vars", items: [{ name: "x overlap", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Do the y ranges overlap?",
          body:
            "Same test vertically: `ay2 <= by1` is `4 ≤ -1` and `by2 <= ay1` is `2 ≤ 0`. Both are False again.\n\nNeither early return fires, so the rectangles really intersect and we move on to the shared region.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "A ends before B starts in y?", left: "4", op: "≤", right: "−1", result: "False" },
            { kind: "calc", label: "B ends before A starts in y?", left: "2", op: "≤", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "y overlap", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Overlap width: 3 − 0",
          body:
            "The shared x span starts at the rightmost left edge, `max(ax1, bx1) = max(-3, 0) = 0`, and ends at the leftmost right edge, `min(ax2, bx2) = min(3, 9) = 3`.\n\nWidth = 3 − 0 = 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "min(ax2, bx2)", value: "3" },
                { name: "max(ax1, bx1)", value: "0" },
              ],
            },
            { kind: "calc", label: "overlap width", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "Overlap height: 2 − 0",
          body:
            "Vertically the shared span runs from `max(ay1, by1) = max(0, -1) = 0` up to `min(ay2, by2) = min(4, 2) = 2`.\n\nHeight = 2 − 0 = 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "min(ay2, by2)", value: "2" },
                { name: "max(ay1, by1)", value: "0" },
              ],
            },
            { kind: "calc", label: "overlap height", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Subtract once: 51 − 6 = 45",
          body:
            "The shared region is `3 × 2 = 6`. Subtract it from the double-counted sum: `51 − 6 = 45`.\n\nThat is the total covered area - A and B together, with the intersection counted exactly once.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "overlap area", left: "3", op: "×", right: "2", result: "6" },
            { kind: "calc", left: "51", op: "−", right: "6", result: "45", verdict: "match", verdictText: "union area" },
            { kind: "answer", label: "return", value: "45", sub: "24 + 27 − 6" },
          ],
        },
      ],
    },
    {
      id: "clamp-overlap",
      name: "Clamp the overlap",
      tagline: "Compute the shared width and height unconditionally, clamp negatives to 0, and subtract once.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "w = min(ax2, bx2) - max(ax1, bx1)",
        "h = min(ay2, by2) - max(ay1, by1)",
        "overlap = max(0, w) * max(0, h)",
        "area_a = (ax2 - ax1) * (ay2 - ay1)",
        "area_b = (bx2 - bx1) * (by2 - by1)",
        "return area_a + area_b - overlap",
      ],
      code: `def compute_area(ax1, ay1, ax2, ay2, bx1, by1, bx2, by2):
    w = min(ax2, bx2) - max(ax1, bx1)
    h = min(ay2, by2) - max(ay1, by1)
    overlap = max(0, w) * max(0, h)
    area_a = (ax2 - ax1) * (ay2 - ay1)
    area_b = (bx2 - bx1) * (by2 - by1)
    return area_a + area_b - overlap`,
      steps: [
        {
          title: "Shared width: 3 − 0",
          body:
            "No branching this time - just compute the intersection edges directly. The shared x range is `[max(ax1, bx1), min(ax2, bx2)] = [0, 3]`.\n\nWidth = 3 − 0 = 3. If the rectangles were apart this number would be negative - that is exactly what we clamp in a moment.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "min(ax2, bx2)", value: "3" },
                { name: "max(ax1, bx1)", value: "0" },
              ],
            },
            { kind: "calc", label: "w", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "Shared height: 2 − 0",
          body:
            "Same vertically: `min(ay2, by2) = min(4, 2) = 2` and `max(ay1, by1) = max(0, -1) = 0`.\n\nHeight = 2 − 0 = 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "min(ay2, by2)", value: "2" },
                { name: "max(ay1, by1)", value: "0" },
              ],
            },
            { kind: "calc", label: "h", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Clamp, then multiply: 3 × 2",
          body:
            "If the rectangles were disjoint, `w` or `h` would be negative and a plain product would be a bogus negative area. `max(0, w)` and `max(0, h)` force a zero overlap instead.\n\nHere both are positive, so the shared area is 3 × 2 = 6.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why max(0, ·) removes the ifs",
            text: "Touching or disjoint rectangles give w ≤ 0 or h ≤ 0. Clamping turns either case into an overlap of 0, so the formula never needs an early return.",
          },
          visual: [
            { kind: "calc", label: "overlap = max(0, w) × max(0, h)", left: "3", op: "×", right: "2", result: "6" },
          ],
        },
        {
          title: "Area A: 6 × 4",
          body: "Now the two areas: A is `(ax2 - ax1) × (ay2 - ay1) = 6 × 4 = 24`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "width", value: "3 − (−3) = 6" },
                { name: "height", value: "4 − 0 = 4" },
              ],
            },
            { kind: "calc", label: "area A", left: "6", op: "×", right: "4", result: "24" },
          ],
        },
        {
          title: "Area B: 9 × 3",
          body: "And B is `(bx2 - bx1) × (by2 - by1) = 9 × 3 = 27`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "width", value: "9 − 0 = 9" },
                { name: "height", value: "2 − (−1) = 3" },
              ],
            },
            { kind: "calc", label: "area B", left: "9", op: "×", right: "3", result: "27" },
          ],
        },
        {
          title: "Sum: 24 + 27 = 51",
          body: "Add the two areas. As before, the shared region is now counted twice.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "calc", left: "24", op: "+", right: "27", result: "51" }],
        },
        {
          title: "Subtract: 51 − 6 = 45",
          body:
            "One subtraction removes the duplicate: `51 - 6 = 45`.\n\nNo branches and no ordering assumptions - the same six lines work for overlapping, touching and disjoint rectangles.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "51", op: "−", right: "6", result: "45", verdict: "match", verdictText: "union area" },
            { kind: "answer", label: "return", value: "45", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
