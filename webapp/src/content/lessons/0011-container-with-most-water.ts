import type { Lesson } from "../../lib/types";

export const containerWithMostWater: Lesson = {
  question: 11,
  statement:
    "Given an integer array `height` of line heights, pick two lines that, together with the x-axis, form a container. Return the maximum amount of water the container can hold - that is, `min(height[i], height[j]) * (j - i)` over all pairs `i < j`.",
  example: {
    input: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
    output: "49",
    explanation: "The lines at indexes 1 and 8 have heights 8 and 7: min(8, 7) * (8 - 1) = 7 * 7 = 49.",
  },
  tags: ["Array", "Two Pointers", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Every pair",
      tagline: "Check all n(n-1)/2 pairs, compute each area, keep the biggest.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        h = min(height[i], height[j])",
        "        area = h * (j - i)",
        "        best = max(best, area)",
        "return best",
      ],
      code: `def max_area(height):
    best = 0
    n = len(height)
    for i in range(n):
        for j in range(i + 1, n):
            h = min(height[i], height[j])
            area = h * (j - i)
            best = max(best, area)
    return best`,
      steps: [
        {
          title: "Every pair of lines is a container",
          body:
            "Two lines at indexes `i < j` hold water up to the **shorter** of them, across the width `j - i`. So the brute force is honest: try every pair.\n\nWith `n = 9` bars there are 9 × 8 / 2 = **36 pairs** to check.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "9" }, { name: "best", value: "0" }] },
            { kind: "calc", label: "pairs to check", left: "9 × 8", op: "/", right: "2", result: "36" },
          ],
        },
        {
          title: "Pair (0, 1): 1 × 1 = 1",
          body:
            "First pair. The water height is `min(1, 8) = 1` and the width is `1 - 0 = 1`.\n\nArea 1 beats `best = 0`, so `best` becomes 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "h = min(height[i], height[j])", left: "h", op: "=", right: "min(1, 8)", result: "1" },
            { kind: "calc", label: "area = h × width", left: "1", op: "×", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Pair (0, 8): 1 × 8 = 8",
          body:
            "Keeping the first bar and sliding `j` all the way right gives the widest container that uses bar 0 - but bar 0 is only 1 tall.\n\n`min(1, 7) = 1`, width 8, area 8. New best.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "active", 8: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 8, tone: "mint" },
              ],
            },
            { kind: "calc", label: "h = min(height[i], height[j])", left: "h", op: "=", right: "min(1, 7)", result: "1" },
            { kind: "calc", label: "area = h × width", left: "1", op: "×", right: "8", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Pair (1, 8): 7 × 7 = 49",
          body:
            "Now the left bar is 8 tall. `min(8, 7) = 7` and the width is 7 - the right bar is the bottleneck.\n\nArea 49 - a big jump.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "out", 1: "active", 8: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 8, tone: "mint" },
              ],
            },
            { kind: "calc", label: "h = min(height[i], height[j])", left: "h", op: "=", right: "min(8, 7)", result: "7" },
            { kind: "calc", label: "area = h × width", left: "7", op: "×", right: "7", result: "49" },
            { kind: "vars", items: [{ name: "best", value: "49", state: "new" }] },
          ],
        },
        {
          title: "Pair (2, 4): 5 × 2 = 10",
          body:
            "Scanning on: `i = 2` (height 6) and `j = 4` (height 5). `min(6, 5) = 5`, width 2.\n\nArea 10 is far below 49 - `best` does not move.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "out", 1: "out", 2: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "h = min(height[i], height[j])", left: "h", op: "=", right: "min(6, 5)", result: "5" },
            { kind: "calc", label: "area = h × width", left: "5", op: "×", right: "2", result: "10" },
            { kind: "vars", items: [{ name: "best", value: "49", state: "found" }, { name: "area", value: "10", state: "muted" }] },
          ],
        },
        {
          title: "Pair (6, 8): 7 × 2 = 14",
          body:
            "Two tall bars - 8 and 7 - but only 2 apart. `min(8, 7) = 7`, width 2, area 14.\n\nStill below 49. Height without width is not enough.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "out", 1: "out", 2: "out", 4: "out", 6: "active", 8: "compare" },
              pointers: [
                { name: "i", index: 6 },
                { name: "j", index: 8, tone: "mint" },
              ],
            },
            { kind: "calc", label: "h = min(height[i], height[j])", left: "h", op: "=", right: "min(8, 7)", result: "7" },
            { kind: "calc", label: "area = h × width", left: "7", op: "×", right: "2", result: "14" },
            { kind: "vars", items: [{ name: "best", value: "49", state: "found" }, { name: "area", value: "14", state: "muted" }] },
          ],
        },
        {
          title: "All 36 pairs checked → 49",
          body:
            "No pair beat (1, 8). The answer is 49.\n\nCorrect, but for `n = 10,000` that is ~50 million area computations. The next approach finds the same answer while never looking at most pairs.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Every pair is independent, so brute force cannot prune - it is Θ(n²) no matter how the bars are arranged.",
          },
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 1: "found", 8: "found" },
              pointers: [
                { name: "best i", index: 1, tone: "mint" },
                { name: "best j", index: 8, tone: "mint" },
              ],
              caption: "the winning container: heights 8 and 7, width 7",
            },
            { kind: "answer", label: "return", value: "49", sub: "best of all 36 pairs" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Start at the widest pair and always move the shorter line inward - it can never help again.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "left, right = 0, n - 1",
        "while left < right:",
        "    h = min(height[left], height[right])",
        "    width = right - left",
        "    best = max(best, h * width)",
        "    if height[left] < height[right]: left += 1",
        "    else: right -= 1",
        "return best",
      ],
      code: `def max_area(height):
    best = 0
    left, right = 0, len(height) - 1
    while left < right:
        h = min(height[left], height[right])
        width = right - left
        best = max(best, h * width)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best`,
      steps: [
        {
          title: "Start at the widest container",
          body:
            "The widest possible pair is the two ends: `left = 0`, `right = 8`, width 8. The water height is `min(1, 7) = 1`, so the area is `1 × 8 = 8`.\n\nThis is a real area, but a small one - the left wall is tiny.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "active", 8: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 8, tone: "mint" },
              ],
            },
            { kind: "calc", label: "h = min(height[left], height[right])", left: "h", op: "=", right: "min(1, 7)", result: "1" },
            { kind: "calc", label: "best = max(best, h × width)", left: "best", op: "=", right: "max(0, 1 × 8)", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "8", state: "new" }] },
          ],
        },
        {
          title: "1 < 7 → move left inward",
          body:
            "Which pointer should move? Think about what each move can do. The width always shrinks by 1, and the height is capped by the **shorter** line.\n\nIf we moved `right`, the height would still be at most 1 (the left line stays), so the area could only shrink. Moving `left` is the only move that might raise the cap. `1 < 7` is True → `left += 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "out", 1: "active", 8: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 8, tone: "mint" },
              ],
              caption: "bar 0 is discarded forever - it was too short to help",
            },
            { kind: "calc", label: "height[left] < height[right]?", left: "1", op: "<", right: "7", result: "True", verdictText: "move left" },
          ],
        },
        {
          title: "(1, 8): 7 × 7 = 49",
          body:
            "With `left` on the tall 8, the right wall becomes the bottleneck: `min(8, 7) = 7`, width 7.\n\nArea 49 - and this time the water rectangle is visibly tall.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "out", 1: "active", 8: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 8, tone: "mint" },
              ],
            },
            { kind: "calc", label: "h = min(height[left], height[right])", left: "h", op: "=", right: "min(8, 7)", result: "7" },
            { kind: "calc", label: "best = max(best, h × width)", left: "best", op: "=", right: "max(8, 7 × 7)", result: "49" },
            { kind: "vars", items: [{ name: "best", value: "49", state: "new" }] },
          ],
        },
        {
          title: "8 > 7 → move right inward",
          body:
            "Mirror of the first move: the right line is shorter (7), so keeping it caps every future area at 7 while the width shrinks. Move `right` instead.\n\n`8 < 7` is False, so the `else` branch runs: `right -= 1`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "out", 1: "active", 8: "out", 7: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", label: "height[left] < height[right]?", left: "8", op: "<", right: "7", result: "False", verdictText: "move right" },
          ],
        },
        {
          title: "(1, 7): 3 × 6 = 18",
          body:
            "`min(8, 3) = 3`, width 6, area 18. Below 49, so `best` stays.\n\nThe short right line (3) is now the cap, so it is the one to move.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "out", 1: "active", 8: "out", 7: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", label: "h = min(height[left], height[right])", left: "h", op: "=", right: "min(8, 3)", result: "3" },
            { kind: "calc", label: "area = h × width", left: "3", op: "×", right: "6", result: "18" },
            { kind: "vars", items: [{ name: "best", value: "49", state: "found" }, { name: "area", value: "18", state: "muted" }] },
          ],
        },
        {
          title: "8 > 3 → move right again",
          body: "Same rule: the shorter side (3) moves. The comparison `8 < 3` is False, so `right` becomes 6.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "out", 1: "active", 7: "out", 6: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", label: "height[left] < height[right]?", left: "8", op: "<", right: "3", result: "False", verdictText: "right is shorter → move right" },
          ],
        },
        {
          title: "(1, 6): 8 × 5 = 40",
          body:
            "Both walls are 8 tall now, but the width has dropped to 5: `8 × 5 = 40`. Still below 49.\n\nWhen the walls tie, the code takes the `else` branch and moves `right` - moving either side is equally safe.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "out", 1: "active", 7: "out", 6: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", label: "h = min(height[left], height[right])", left: "h", op: "=", right: "min(8, 8)", result: "8" },
            { kind: "calc", label: "area = h × width", left: "8", op: "×", right: "5", result: "40" },
            { kind: "vars", items: [{ name: "best", value: "49", state: "found" }, { name: "area", value: "40", state: "muted" }] },
          ],
        },
        {
          title: "8 = 8 → move right once more",
          body:
            "The tie comparison `8 < 8` is False, so `right -= 1` → 5. From here every remaining pair is narrower than 5 and no taller than 8, so none can reach 49.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 0: "out", 1: "active", 6: "out", 5: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "height[left] < height[right]?", left: "8", op: "<", right: "8", result: "False", verdictText: "tie → move right" },
          ],
        },
        {
          title: "Pointers meet → return 49",
          body:
            "The remaining pairs - (1,5) = 16, (1,4) = 15, (1,3) = 4, (1,2) = 6 - all lose. When `left == right` the loop stops.\n\nEvery bar was visited at most once, so the whole scan is O(n) with O(1) extra space: 8 area checks instead of 36.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why discarding is safe",
            text: "When height[left] is the shorter wall, any container using it has height <= height[left] and width < current width, so it cannot beat the current area. Discarding it loses nothing.",
          },
          visual: [
            {
              kind: "bars",
              label: "height",
              values: [1, 8, 6, 2, 5, 4, 8, 3, 7],
              states: { 1: "found", 8: "found" },
              pointers: [
                { name: "best left", index: 1, tone: "mint" },
                { name: "best right", index: 8, tone: "mint" },
              ],
              caption: "the winner: min(8, 7) × (8 − 1) = 49",
            },
            { kind: "answer", label: "return", value: "49", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
