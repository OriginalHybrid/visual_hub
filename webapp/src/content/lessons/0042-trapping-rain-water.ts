import type { Lesson } from "../../lib/types";

export const trappingRainWater: Lesson = {
  question: 42,
  statement:
    "Given `n` non-negative integers representing an elevation map where every bar has width 1, compute how many units of water it can trap after raining. Above each bar the water surface is capped by the shorter of the tallest walls on its left and right.",
  example: {
    input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
    output: "6",
    explanation:
      "The map traps 1 unit above index 2, 1 above 4, 2 above 5, 1 above 6 and 1 above 9 - 6 units in total.",
  },
  tags: ["Array", "Two Pointers", "Dynamic Programming"],
  approaches: [
    {
      id: "scan-both-sides",
      name: "Scan both sides per bar",
      tagline: "For each bar, find the tallest wall on each side - the water above it is the lower wall minus its height.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 0..n-1:",
        "    left_max  = max(height[0..i])",
        "    right_max = max(height[i..n-1])",
        "    total += min(left_max, right_max) - height[i]",
        "return total",
      ],
      code: `def trap(height):
    total = 0
    for i, h in enumerate(height):
        left_max = max(height[:i + 1])
        right_max = max(height[i:])
        total += min(left_max, right_max) - h
    return total`,
      steps: [
        {
          title: "Water needs a wall on both sides",
          body:
            "After it rains, water above bar `i` settles at the height of the **shorter** surrounding wall: `min(tallest left, tallest right)`. The bar itself takes up `height[i]` of that, so the water is the difference.\n\nThe brute force takes the formula literally and recomputes both maxima from scratch for every single bar.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "12 bars, each 1 unit wide",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "12" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: walls 1 and 3 → 1 unit",
          body:
            "Bar 2 has height 0. The tallest wall to its left is the 1 at index 1; to its right everything is dominated by the 3 at index 7.\n\nThe surface is `min(1, 3) = 1`, so this dip holds `1 - 0 = 1` unit.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 1: "compare", 2: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "left wall", index: 1 },
                { name: "right wall", index: 7, tone: "mint" },
              ],
              caption: "shaded = the surface between the two walls",
            },
            { kind: "calc", label: "water above bar 2", left: "min(1, 3)", op: "−", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 4: walls 2 and 3 → 1 unit",
          body:
            "Now the left wall is the 2 at index 3, while the right wall is still the 3 at index 7. Bar 4 is height 1.\n\n`min(2, 3) - 1 = 1`, so one more unit is trapped and `total` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 3: "compare", 4: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "left wall", index: 3 },
                { name: "right wall", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", label: "water above bar 4", left: "min(2, 3)", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 5: the deepest dip → 2 units",
          body:
            "Bar 5 has height 0 and sits between the same two walls (2 on the left, 3 on the right).\n\n`min(2, 3) - 0 = 2` - the biggest single puddle - so `total` jumps to 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 3: "compare", 5: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 5 },
                { name: "left wall", index: 3 },
                { name: "right wall", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", label: "water above bar 5", left: "min(2, 3)", op: "−", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 6: walls 2 and 3 → 1 unit",
          body:
            "Bar 6 is height 1 and is still bounded by 2 on the left and 3 on the right.\n\n`min(2, 3) - 1 = 1`, pushing `total` to 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 3: "compare", 6: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 6 },
                { name: "left wall", index: 3 },
                { name: "right wall", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", label: "water above bar 6", left: "min(2, 3)", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "new" }] },
          ],
        },
        {
          title: "i = 9: walls 3 and 2 → 1 unit",
          body:
            "Past the peak the roles flip: the tallest left wall is the 3 at index 7, and the right wall drops to the 2 at index 10.\n\n`min(3, 2) - 1 = 1`, so the last unit lands and `total` is 6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 7: "compare", 9: "active", 10: "compare" },
              pointers: [
                { name: "i", index: 9 },
                { name: "left wall", index: 7 },
                { name: "right wall", index: 10, tone: "mint" },
              ],
            },
            { kind: "calc", label: "water above bar 9", left: "min(3, 2)", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Every bar checked → 6",
          body:
            "The water columns add up to `0+0+1+0+1+2+1+0+0+1+0+0 = 6`.\n\nCorrect - but each bar rescanned up to `n` cells on each side. For n = 10,000 that is about 100 million reads.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The cost",
            text: "The two maxima are recomputed from scratch at every bar, so the work grows with n². The next approaches compute the same maxima once.",
          },
          visual: [
            {
              kind: "array",
              label: "water per bar",
              values: [0, 0, 1, 0, 1, 2, 1, 0, 0, 1, 0, 0],
              states: { 2: "found", 4: "found", 5: "found", 6: "found", 9: "found" },
              caption: "sum = 6",
            },
            { kind: "answer", label: "return", value: "6", sub: "brute force · O(n²)" },
          ],
        },
      ],
    },
    {
      id: "prefix-suffix-max",
      name: "Prefix and suffix maxima",
      tagline: "Precompute the tallest wall on each side once, then every bar costs O(1).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(height)",
        "right_max = [0] * n",
        "run = 0",
        "for i from n-1 down to 0:",
        "    right_max[i] = run",
        "    run = max(run, height[i])",
        "total, left_max = 0, 0",
        "for i in 0..n-1:",
        "    left_max = max(left_max, height[i])",
        "    total += max(min(left_max, right_max[i]) - height[i], 0)",
        "return total",
      ],
      code: `def trap(height):
    n = len(height)
    right_max = [0] * n
    run = 0
    for i in range(n - 1, -1, -1):
        right_max[i] = run
        run = max(run, height[i])
    total, left_max = 0, 0
    for i in range(n):
        left_max = max(left_max, height[i])
        total += max(min(left_max, right_max[i]) - height[i], 0)
    return total`,
      steps: [
        {
          title: "Sweep from the right once",
          body:
            "The left-to-right scan of the brute force is pure waste - the right wall at bar 2 is the same as at bar 3. So precompute it: walk from the right edge and keep `run`, the tallest bar seen so far.\n\nAt index 7 (the peak) `right_max[7] = 2` is already stored, and then `run` jumps to 3. Every bar left of 7 will read 3 as its right wall.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "array",
              label: "right_max (being filled)",
              values: ["·", "·", "·", "·", "·", "·", "·", 2, 2, 2, 1, 0],
              states: { 7: "active" },
              caption: "right_max[i] = tallest bar strictly to the right of i",
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "3", state: "new" },
                { name: "right_max[7]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 2: left 1, right 3 → 1 unit",
          body:
            "The suffix pass is done: `right_max = [3,3,3,3,3,3,3,2,2,2,1,0]`. Now sweep left, keeping `left_max` the same way.\n\nAt bar 2: `left_max = max(0, 1, 0) = 1` and the table says `right_max[2] = 3`, so `min(1, 3) - 0 = 1` unit is trapped.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 1: "compare", 2: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "left wall", index: 1 },
                { name: "right wall", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "right_max",
              values: [3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 1, 0],
              states: { 2: "active" },
              caption: "right_max[2] = 3",
            },
            { kind: "calc", label: "water above bar 2", left: "min(1, 3)", op: "−", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "left_max", value: "1" }, { name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 4: left 2, right 3 → 1 unit",
          body:
            "The bar at index 3 raises `left_max` to 2. Bar 4 is height 1, and `right_max[4] = 3` is read straight from the table - no rescanning.\n\n`min(2, 3) - 1 = 1`, `total = 2`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 3: "compare", 4: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "left wall", index: 3 },
                { name: "right wall", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "right_max",
              values: [3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 1, 0],
              states: { 4: "active" },
              caption: "right_max[4] = 3",
            },
            { kind: "calc", label: "water above bar 4", left: "min(2, 3)", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "left_max", value: "2" }, { name: "total", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 5: the deepest dip → 2 units",
          body:
            "Bar 5 is height 0, `left_max` stays 2 and `right_max[5] = 3`.\n\n`min(2, 3) - 0 = 2`, so `total` climbs to 4 - the same puddle the brute force found, now in one subtraction.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 3: "compare", 5: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 5 },
                { name: "left wall", index: 3 },
                { name: "right wall", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "right_max",
              values: [3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 1, 0],
              states: { 5: "active" },
              caption: "right_max[5] = 3",
            },
            { kind: "calc", label: "water above bar 5", left: "min(2, 3)", op: "−", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "left_max", value: "2" }, { name: "total", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 7: min(3, 2) − 3 is negative",
          body:
            "At the peak, `left_max` becomes 3 - but the table stores only what lies **strictly right** of 7, namely 2.\n\n`min(3, 2) - 3 = -1`. Without the clamp `max(..., 0)` the total would shrink by one - so the clamp is not decoration, it is the fix for exactly this case. Bar 7 adds 0, `total` stays 4.",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why the clamp exists",
            text: "right_max[i] excludes bar i itself, so min(left_max, right_max[i]) can be smaller than height[i]. Water can never be negative, hence max(..., 0).",
          },
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 7: "active", 8: "compare" },
              pointers: [
                { name: "i · left wall", index: 7 },
                { name: "right wall", index: 8, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "right_max",
              values: [3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 1, 0],
              states: { 7: "active" },
              caption: "right_max[7] = 2",
            },
            { kind: "calc", left: "min(3, 2)", op: "−", right: "3", result: "−1" },
            { kind: "calc", left: "max(−1, 0)", op: "→", right: "water", result: "0" },
            { kind: "vars", items: [{ name: "left_max", value: "3" }, { name: "total", value: "4" }] },
          ],
        },
        {
          title: "i = 9: left 3, right 2 → 1 unit",
          body:
            "On the far side of the peak `left_max = 3` and the table gives `right_max[9] = 2`.\n\n`min(3, 2) - 1 = 1`, the final unit - `total = 6`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 7: "compare", 9: "active", 10: "compare" },
              pointers: [
                { name: "i", index: 9 },
                { name: "left wall", index: 7 },
                { name: "right wall", index: 10, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "right_max",
              values: [3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 1, 0],
              states: { 9: "active" },
              caption: "right_max[9] = 2",
            },
            { kind: "calc", label: "water above bar 9", left: "min(3, 2)", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "left_max", value: "3" }, { name: "total", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Two passes → 6",
          body:
            "One pass fills `right_max`, one pass fills `left_max` on the fly. Every bar is visited twice, so the time is O(n) - paid for with an O(n) table.\n\nThe next approach throws the table away and still stays linear.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "water per bar",
              values: [0, 0, 1, 0, 1, 2, 1, 0, 0, 1, 0, 0],
              states: { 2: "found", 4: "found", 5: "found", 6: "found", 9: "found" },
              caption: "sum = 6",
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Walk inward from both ends; the shorter wall decides the surface, so only it moves.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total, left, right, level = 0, 0, n-1, 0",
        "while left < right:",
        "    if height[left] < height[right]:",
        "        lower = height[left]",
        "        left += 1",
        "    else:",
        "        lower = height[right]",
        "        right -= 1",
        "    level = max(level, lower)",
        "    total += level - lower",
        "return total",
      ],
      code: `def trap(height):
    total, left, right, level = 0, 0, len(height) - 1, 0
    while left < right:
        if height[left] < height[right]:
            lower = height[left]
            left += 1
        else:
            lower = height[right]
            right -= 1
        level = max(level, lower)
        total += level - lower
    return total`,
      steps: [
        {
          title: "Pointers at both ends",
          body:
            "The prefix/suffix approach stores two maxima arrays. Two pointers keep the same information implicitly: `left` and `right` close in from the edges, and `level` remembers the highest wall already walked past.\n\nThe rule: always move the **shorter** wall. A wall that is shorter than the opposite one caps all remaining water on its side, so it can never be the missing piece.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 11, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "11" },
                { name: "level", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Drain the ends: no water yet",
          body:
            "`0 < 1` is True, so the left wall moves: `lower = 0`, `left = 1`. Then `1 < 1` is False, so the right wall moves: `lower = 1`, `right = 10`, and `level` becomes 1.\n\nBoth ends are edges of the map - nothing can pool above them - so the first credits are 0 and 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 0: "out", 11: "out", 1: "active", 10: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 10, tone: "mint" },
              ],
              caption: "shaded: what the two current walls alone could hold",
            },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True", verdictText: "move left" },
            { kind: "calc", left: "1", op: "<", right: "1", result: "False", verdictText: "tie → move right" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "10" },
                { name: "level", value: "1", state: "new" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "1 < 2 → step left, still no water",
          body:
            "Compare the walls: `height[1] = 1 < height[10] = 2`. The left wall is shorter, so move it: `lower = 1`, `left = 2`.\n\n`level = max(1, 1) = 1` and `1 - 1 = 0` units are credited.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 0: "out", 1: "out", 2: "active", 10: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 10, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True", verdictText: "move left" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "10" },
                { name: "level", value: "1" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First puddle: 0 < 2 → +1",
          body:
            "At `left = 2` the bar is height 0 while the right wall is 2: `0 < 2`, move left again.\n\n`lower = 0` and `level = 1`, so this bar is credited `1 - 0 = 1` unit. `total` is no longer zero.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 2: "out", 3: "active", 10: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 10, tone: "mint" },
              ],
            },
            { kind: "calc", label: "water at bar 2", left: "level", op: "−", right: "0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "10" },
                { name: "level", value: "1" },
                { name: "total", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Right side collapses to the peak",
          body:
            "`2 < 2` is False, so the right wall moves: `lower = 2`, `right = 9`, `level = 2`. Then `2 < 1` is False again: bar 9 is height 1 and earns `2 - 1 = 1` unit, `right = 8`. Finally `2 < 2` is False: `lower = 2`, `right = 7`.\n\nThree moves, one unit: `total = 2`, and the right pointer now sits on the tallest bar.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 3: "active", 8: "out", 9: "out", 10: "out", 7: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 7, tone: "mint" },
              ],
              caption: "right 10 → 9 → 8 → 7",
            },
            { kind: "calc", left: "level", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "7" },
                { name: "level", value: "2", state: "new" },
                { name: "total", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2 < 3 → step left",
          body:
            "Now the left wall (2) is shorter than the 3 at index 7, so it moves: `lower = 2`, `left = 4`.\n\nBar 3 sits exactly at `level = 2`, so it traps `2 - 2 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 3: "out", 4: "active", 7: "compare" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdictText: "move left" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "right", value: "7" },
                { name: "level", value: "2" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "1 < 3 → +1",
          body:
            "`height[4] = 1 < 3`, move left: `lower = 1`, `left = 5`.\n\nThe bar is below the surface, so it earns `level - lower = 2 - 1 = 1` unit. `total = 3`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 4: "out", 5: "active", 7: "compare" },
              pointers: [
                { name: "left", index: 5 },
                { name: "right", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", label: "water at bar 4", left: "level", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "5" },
                { name: "right", value: "7" },
                { name: "level", value: "2" },
                { name: "total", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "0 < 3 → the big puddle, +2",
          body:
            "Bar 5 is height 0 and still below the surface: `0 < 3`, `lower = 0`, `left = 6`.\n\n`level - lower = 2 - 0 = 2` units - the deepest single credit - so `total = 5`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 5: "out", 6: "active", 7: "compare" },
              pointers: [
                { name: "left", index: 6 },
                { name: "right", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", label: "water at bar 5", left: "level", op: "−", right: "0", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "6" },
                { name: "right", value: "7" },
                { name: "level", value: "2" },
                { name: "total", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "1 < 3 → +1, pointers meet",
          body:
            "Last step: `lower = 1`, `left = 7`, and `level - lower = 2 - 1 = 1` unit. `total = 6`.\n\nNow `left == right`, the loop ends. Every bar was visited at most once: O(n) time and O(1) extra space - the best of both worlds.",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why moving the shorter wall is safe",
            text: "The water above the shorter wall is capped by the taller one opposite, and its own side can only get shorter as the pointer moves in. So its water is final - credit it and discard the bar.",
          },
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1],
              states: { 6: "out", 7: "found" },
              pointers: [
                { name: "left = right", index: 7, tone: "mint" },
              ],
              caption: "the pointers meet on the tallest bar",
            },
            { kind: "calc", label: "water at bar 6", left: "level", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "level", value: "2" },
                { name: "total", value: "6", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
