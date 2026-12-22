import type { Lesson } from "../../lib/types";

export const maximumNumberOfVisiblePoints: Lesson = {
  question: 1610,
  statement:
    "You are standing at `location`. Given the coordinates of `points` and a viewing `angle` in degrees, return the maximum number of points you can see at once - a point is visible if it lies inside some window of `angle` degrees. Points exactly at `location` always count, whatever direction you look in.",
  example: {
    input: "points = [[2,1],[2,2],[3,4],[1,1]], angle = 90, location = [1,1]",
    output: "4",
    explanation:
      "The directions are 0°, 45° and 56.31°, so a 90° window starting at 0° sees all three, plus [1,1] which sits at the location.",
  },
  tags: ["Array", "Math", "Geometry", "Sorting", "Sliding Window"],
  approaches: [
    {
      id: "brute-force-windows",
      name: "Brute force over starts",
      tagline: "Turn every point into an angle, then try every point as the start of the window.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "angles, extra = [], 0",
        "for each point p:",
        "    if p == location: extra += 1",
        "    else: angles.append(atan2(dy, dx))",
        "d = radians(angle)",
        "best = 0",
        "for a in angles:",
        "    count = 0",
        "    for b in angles:",
        "        if (b - a) mod 2π <= d:",
        "            count += 1",
        "    best = max(best, count)",
        "return best + extra",
      ],
      code: `import math
def visible_points(points, angle, location):
    x0, y0 = location
    angles, extra = [], 0
    for x, y in points:
        if [x, y] == location:
            extra += 1
        else:
            angles.append(math.atan2(y - y0, x - x0))
    d = math.radians(angle)
    best = 0
    for a in angles:
        count = 0
        for b in angles:
            if (b - a) % (2 * math.pi) <= d:
                count += 1
        best = max(best, count)
    return best + extra`,
      steps: [
        {
          title: "Every point is measured from location",
          body:
            "You stand at `location`, so each point matters only through its offset `(x - x0, y - y0)`. The brute-force plan: turn every point into a direction, then try every point as the start of the viewing window.\n\nThe example has four points; `[1, 1]` is exactly where you stand.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [2, 1],
                [2, 2],
                [3, 4],
                [1, 1],
              ],
              states: { "3,0": "active", "3,1": "active" },
              caption: "each row is [x, y]",
            },
            {
              kind: "vars",
              items: [
                { name: "location", value: "[1, 1]" },
                { name: "angle", value: "90°" },
              ],
            },
          ],
        },
        {
          title: "Offsets become angles",
          body:
            "Subtract the location, then feed the offset into `atan2(dy, dx)`, which returns the direction in radians from -π to π.\n\n(1, 0) → 0°, (1, 1) → 45°, (2, 3) → 56.31°. The point at (0, 0) has no direction - it is handled separately.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "point − location",
              rows: [
                [1, 0],
                [1, 1],
                [2, 3],
                [0, 0],
              ],
              states: { "3,0": "muted", "3,1": "muted" },
              caption: "the last row is the location itself",
            },
            {
              kind: "array",
              label: "angles",
              values: ["0°", "45°", "56.31°"],
              indexLabels: ["[2,1]", "[2,2]", "[3,4]"],
              caption: "atan2 output converted to degrees, rounded for display",
            },
          ],
        },
        {
          title: "The location point always counts",
          body:
            "`[1, 1] == location`, so it never becomes an angle: `extra` counts it once and it is added to the answer at the end, no matter where you look.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [2, 1],
                [2, 2],
                [3, 4],
                [1, 1],
              ],
              states: { "3,0": "found", "3,1": "found" },
            },
            { kind: "vars", items: [{ name: "extra", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Window width in radians",
          body: "`angle` arrives in degrees but the angles are in radians, so convert once: `90° = 90 · π/180 = π/2 ≈ 1.5708`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "90", op: "×", right: "π/180", result: "π/2 ≈ 1.5708" },
            { kind: "vars", items: [{ name: "d", value: "1.5708 rad" }] },
          ],
        },
        {
          title: "Window at 0° sees all three",
          body:
            "For each start angle `a`, count every `b` with `(b - a) mod 2π ≤ d`. Starting at 0°: 0 − 0 = 0, 45 − 0 = 45, 56.31 − 0 = 56.31 - the largest difference decides, and 56.31° ≤ 90°.\n\ncount = 3, so best = 3.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "window starting at 0°",
              values: ["0°", "45°", "56.31°"],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "calc",
              left: "56.31",
              op: "−",
              right: "0",
              result: "56.31",
              verdict: "match",
              verdictText: "≤ 90° ✓ (the largest difference)",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Window at 45° sees two",
          body:
            "Start at the second angle. 45° is 0 away and 56.31° is 11.31 away, but 0° is behind - going forward it is `(0 - 45) mod 360 = 315°`, far outside 90°.\n\ncount = 2, best stays 3.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "window starting at 45°",
              values: ["0°", "45°", "56.31°"],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "active", 2: "active" },
            },
            { kind: "calc", left: "0", op: "−", right: "45", result: "−45" },
            { kind: "calc", left: "−45", op: "+", right: "360", result: "315", verdict: "too-big", verdictText: "315° > 90°" },
            { kind: "calc", left: "56.31", op: "−", right: "45", result: "11.31", verdict: "match", verdictText: "≤ 90°" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Window at 56.31° sees one",
          body:
            "Starting at the largest angle, both earlier points are behind: `(0 - 56.31) mod 360 = 303.69°` and `(45 - 56.31) mod 360 = 348.69°`, both greater than 90°.\n\ncount = 1, best stays 3.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "window starting at 56.31°",
              values: ["0°", "45°", "56.31°"],
              window: { from: 2, to: 2 },
              states: { 0: "out", 1: "out", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "0° from here", value: "303.69° > 90° ✗" },
                { name: "45° from here", value: "348.69° > 90° ✗" },
                { name: "count", value: "1" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3 + 1 = 4",
          body:
            "best = 3 angles inside one window, plus the 1 point that sits at the location: 4.\n\nCost: n possible starts × n checks - O(n²) time, O(n) space for the angle list.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "best window + points at location" },
          ],
        },
      ],
    },
    {
      id: "sort-bisect",
      name: "Sort + binary search",
      tagline: "Sort the angles, duplicate them around the circle, and bisect the end of each window.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "angles, extra = [], 0",
        "for each point p:",
        "    if p == location: extra += 1",
        "    else: angles.append(atan2(dy, dx))",
        "angles.sort()",
        "doubled = angles + [a + 2π for a in angles]",
        "d = radians(angle)",
        "best = 0",
        "for i in range(len(angles)):",
        "    j = bisect_right(doubled, doubled[i] + d)",
        "    best = max(best, j - i)",
        "return best + extra",
      ],
      code: `import math
from bisect import bisect_right
def visible_points(points, angle, location):
    x0, y0 = location
    angles, extra = [], 0
    for x, y in points:
        if [x, y] == location:
            extra += 1
        else:
            angles.append(math.atan2(y - y0, x - x0))
    angles.sort()
    doubled = angles + [a + 2 * math.pi for a in angles]
    d = math.radians(angle)
    best = 0
    for i in range(len(angles)):
        j = bisect_right(doubled, doubled[i] + d)
        best = max(best, j - i)
    return best + extra`,
      steps: [
        {
          title: "Same setup: angles + extra",
          body:
            "The first half is identical to the brute force: directions 0°, 45°, 56.31°, and `extra = 1` for the point at the location.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "angles", values: ["0°", "45°", "56.31°"] },
            { kind: "vars", items: [{ name: "extra", value: "1" }] },
          ],
        },
        {
          title: "Sort the angles",
          body:
            "Sorted angles turn the circle into a line: `[0°, 45°, 56.31°]`. A viewing window is now a contiguous slice of this list.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [{ kind: "array", label: "angles (sorted)", values: ["0°", "45°", "56.31°"] }],
        },
        {
          title: "Duplicate one full turn later",
          body:
            "A window may wrap past 0°, so append every angle + 360°: `[0°, 45°, 56.31°, 360°, 405°, 416.31°]`.\n\nEvery circular window now appears as an ordinary slice of this doubled list.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "doubled",
              values: ["0°", "45°", "56.31°", "360°", "405°", "416.31°"],
              states: { 3: "muted", 4: "muted", 5: "muted" },
              caption: "the second copy is the same angles after one full turn",
            },
          ],
        },
        {
          title: "d = 90° = π/2",
          body: "As before, the window width is converted to radians once.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "90", op: "×", right: "π/180", result: "π/2 ≈ 1.5708" },
            { kind: "vars", items: [{ name: "d", value: "1.5708 rad" }] },
          ],
        },
        {
          title: "i = 0: find the window end",
          body:
            "For each start `i`, `bisect_right` finds the first index whose angle is greater than `angles[i] + d` - everything before it fits.\n\nTarget: 0 + 90 = 90. The first angle beyond 90° is 360° at index 3, so j = 3 and the window holds 3 angles.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "doubled",
              values: ["0°", "45°", "56.31°", "360°", "405°", "416.31°"],
              window: { from: 0, to: 2 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "90", result: "90" },
            {
              kind: "vars",
              items: [
                { name: "j", value: "3" },
                { name: "j − i", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: target 135",
          body:
            "45 + 90 = 135. The first angle beyond 135° is still 360°, so j = 3 and the window is `[45°, 56.31°]` - 2 angles. best stays 3.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "doubled",
              values: ["0°", "45°", "56.31°", "360°", "405°", "416.31°"],
              window: { from: 1, to: 2 },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "45", op: "+", right: "90", result: "135" },
            {
              kind: "vars",
              items: [
                { name: "j − i", value: "2" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The rest of the sweep",
          body:
            "i = 2: target 146.31 → j = 3 → 1 angle. i = 3 (360°): target 450 → j = 6 → 3 angles. i = 4 (405°): target 495 → 2. i = 5: target 506.31 → 1.\n\nNo window beats 3.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i=2", value: "1" },
                { name: "i=3", value: "3" },
                { name: "i=4", value: "2" },
                { name: "i=5", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3 + 1 = 4",
          body:
            "Each start does one binary search instead of a full scan: O(n log n) time, O(n) space. The answer is best + extra.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sort-sliding-window",
      name: "Sort + sliding window",
      tagline: "One window that only moves forward: grow right, pull left in while it is too wide.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "angles, extra = [], 0",
        "for each point p:",
        "    if p == location: extra += 1",
        "    else: angles.append(atan2(dy, dx))",
        "angles.sort()",
        "angles += [a + 2π for a in angles]",
        "d = radians(angle)",
        "left = best = 0",
        "for right in range(len(angles)):",
        "    while angles[right] - angles[left] > d:",
        "        left += 1",
        "    best = max(best, right - left + 1)",
        "return best + extra",
      ],
      code: `import math
def visible_points(points, angle, location):
    x0, y0 = location
    angles, extra = [], 0
    for x, y in points:
        if [x, y] == location:
            extra += 1
        else:
            angles.append(math.atan2(y - y0, x - x0))
    angles.sort()
    angles += [a + 2 * math.pi for a in angles]
    d = math.radians(angle)
    left = best = 0
    for right in range(len(angles)):
        while angles[right] - angles[left] > d:
            left += 1
        best = max(best, right - left + 1)
    return best + extra`,
      steps: [
        {
          title: "Angles first, extra counted",
          body:
            "Same preparation: each point becomes a direction, and the point at the location is counted in `extra`.\n\nangles = `[0°, 45°, 56.31°]`, extra = 1.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "angles", values: ["0°", "45°", "56.31°"] },
            { kind: "vars", items: [{ name: "extra", value: "1" }] },
          ],
        },
        {
          title: "Sort the angles",
          body: "Sorted order is what lets the window move forward only - it never has to jump back.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [{ kind: "array", label: "angles (sorted)", values: ["0°", "45°", "56.31°"] }],
        },
        {
          title: "Duplicate one full turn later",
          body:
            "`angles += [a + 360° for a in angles]` makes the list circular: a window starting near the end can keep reading into the second copy.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "angles (doubled)",
              values: ["0°", "45°", "56.31°", "360°", "405°", "416.31°"],
              states: { 3: "muted", 4: "muted", 5: "muted" },
            },
          ],
        },
        {
          title: "d = π/2, left = best = 0",
          body: "Convert the angle to radians and initialise the window. `left` is its start, `right` will be its end, `best` the largest size seen.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "90", op: "×", right: "π/180", result: "π/2 ≈ 1.5708" },
            {
              kind: "vars",
              items: [
                { name: "d", value: "1.5708" },
                { name: "left", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 0: window [0°]",
          body:
            "The window is `[left..right]`. For right = 0, the while test is `0 - 0 = 0 > 90`? No - so nothing shrinks. Size 1, best = 1.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "window",
              values: ["0°", "45°", "56.31°", "360°", "405°", "416.31°"],
              window: { from: 0, to: 0 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: "−", right: "0", result: "0", verdict: "match", verdictText: "≤ 90°" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "right = 1, 2: window grows to 3",
          body:
            "45 − 0 = 45 and 56.31 − 0 = 56.31, both ≤ 90, so `left` stays at 0 and the window covers `[0°, 45°, 56.31°]`.\n\nbest = 3.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "window",
              values: ["0°", "45°", "56.31°", "360°", "405°", "416.31°"],
              window: { from: 0, to: 2 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "45", op: "−", right: "0", result: "45" },
            { kind: "calc", left: "56.31", op: "−", right: "0", result: "56.31" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 3: 360 − 0 = 360 > 90",
          body:
            "The doubled part starts: this angle is 360°, the copy of 0°. `360 - 0 = 360` is bigger than 90°, so the window is too wide and the while loop must shrink it from the left.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "window (too wide)",
              values: ["0°", "45°", "56.31°", "360°", "405°", "416.31°"],
              window: { from: 0, to: 3 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              states: { 3: "compare" },
            },
            { kind: "calc", left: "360", op: "−", right: "0", result: "360", verdict: "too-big", verdictText: "> 90° → left += 1" },
          ],
        },
        {
          title: "left slides to 3",
          body:
            "The while loop repeats until the window fits: 360 − 45 = 315 > 90 → left = 2. 360 − 56.31 = 303.69 > 90 → left = 3. Now 360 − 360 = 0 ≤ 90, stop.\n\nThe window is just `[360°]`, so best stays 3.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "window after shrinking",
              values: ["0°", "45°", "56.31°", "360°", "405°", "416.31°"],
              window: { from: 3, to: 3 },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "calc", left: "360", op: "−", right: "45", result: "315", verdict: "too-big", verdictText: "> 90° → left = 2" },
            { kind: "calc", left: "360", op: "−", right: "56.31", result: "303.69", verdict: "too-big", verdictText: "> 90° → left = 3" },
            { kind: "calc", left: "360", op: "−", right: "360", result: "0", verdict: "match", verdictText: "≤ 90° → stop" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 4, 5: the copies fit",
          body:
            "405 − 360 = 45 and 416.31 − 360 = 56.31, both ≤ 90, so the window grows to `[360°, 405°, 416.31°]` - size 3 again. best stays 3.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "window",
              values: ["0°", "45°", "56.31°", "360°", "405°", "416.31°"],
              window: { from: 3, to: 5 },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "405", op: "−", right: "360", result: "45" },
            { kind: "calc", left: "416.31", op: "−", right: "360", result: "56.31" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3 + 1 = 4",
          body:
            "best = 3 plus the point at the location = 4.\n\n`right` walks the doubled list once and `left` only moves forward, so the sweep is O(n); sorting dominates: O(n log n) time, O(n) space.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
