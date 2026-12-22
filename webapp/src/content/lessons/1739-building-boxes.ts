import type { Lesson } from "../../lib/types";

export const buildingBoxes: Lesson = {
  question: 1739,
  statement:
    "You have `n` unit cubes to place in a cubic storeroom of side `n`, packing them against the corner where two walls meet the floor. Boxes may sit anywhere on the floor, but a box can only carry another box on top of it when all four of its vertical sides are supported by a wall or another box. Return the minimum possible number of boxes touching the floor.",
  example: {
    input: "n = 10",
    output: "6",
    explanation:
      "A staircase pyramid with layers of 1, 3 and 6 boxes uses exactly 10 boxes, and its bottom layer - the boxes on the floor - has 6.",
  },
  tags: ["Math", "Greedy", "Binary Search"],
  approaches: [
    {
      id: "layer-simulation",
      name: "Layer-by-layer simulation",
      tagline: "Stack complete triangular layers, then extend the floor one supporting box at a time.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "s, k = 0, 1                    # s = boxes placed, k = next layer",
        "while s + k * (k + 1) // 2 <= n:",
        "    s += k * (k + 1) // 2",
        "    k += 1",
        "k -= 1                         # k complete layers were built",
        "ans = k * (k + 1) // 2          # floor boxes of the pyramid",
        "k = 1",
        "while s < n:                   # add a floor box with capacity k",
        "    ans += 1",
        "    s += k",
        "    k += 1",
        "return ans",
      ],
      code: `def minimum_boxes(n):
    s, k = 0, 1
    while s + k * (k + 1) // 2 <= n:
        s += k * (k + 1) // 2
        k += 1
    k -= 1
    ans = k * (k + 1) // 2
    k = 1
    while s < n:
        ans += 1
        s += k
        k += 1
    return ans`,
      steps: [
        {
          title: "Triangular layers, stacked",
          body:
            "In the corner the boxes pack as a staircase: layer `k` (counted from the top) holds `k(k+1)/2` boxes, so the layers cost 1, 3, 6, 10, ... and the **bottom** layer is exactly the set of boxes touching the floor.\n\nGreedy plan: build complete layers while they fit, then extend the floor. Start with `n = 10`, `s = 0` boxes placed and next layer `k = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "boxes in layer k",
              values: [1, 3, 6, 10],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
              caption: "layer k costs k(k+1)/2 · the bottom layer touches the floor",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "s (placed)", value: "0" },
                { name: "k (next layer)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Layer 1 costs 1: 0 + 1 ≤ 10",
          body:
            "Check the loop condition first: boxes already placed plus the price of layer `k` must fit in `n`. Layer 1 needs `1·2//2 = 1` box, and `0 + 1 = 1 ≤ 10`, so it can be built.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "boxes in layer k",
              values: [1, 3, 6, 10],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "calc",
              left: "0 + 1",
              op: "≤",
              right: "10",
              result: "True",
              verdict: "match",
              verdictText: "layer 1 fits",
            },
          ],
        },
        {
          title: "Build layer 1: s = 1, k = 2",
          body:
            "Add the layer's boxes: `1·2//2 = 1`, so `s = 0 + 1 = 1`. Then move on: `k = 2` is the next layer to try.\n\nA one-layer pyramid has exactly one box on the floor.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "boxes in layer k",
              values: [1, 3, 6, 10],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "calc", left: "1 × 2", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "s", value: "0 + 1 = 1", state: "active" },
                { name: "k", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Layer 2 costs 3: 1 + 3 ≤ 10",
          body: "The next layer needs `2·3//2 = 3` boxes. `1 + 3 = 4 ≤ 10`, so keep going.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "boxes in layer k",
              values: [1, 3, 6, 10],
              states: { 0: "found", 1: "compare", 2: "muted", 3: "muted" },
            },
            {
              kind: "calc",
              left: "1 + 3",
              op: "≤",
              right: "10",
              result: "True",
              verdict: "match",
              verdictText: "layer 2 fits",
            },
          ],
        },
        {
          title: "Build layer 2: s = 4, k = 3",
          body: "`s = 1 + 3 = 4` and `k = 3`. Two complete layers hold 4 boxes, with 3 of them on the floor.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "boxes in layer k",
              values: [1, 3, 6, 10],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
            },
            { kind: "calc", left: "2 × 3", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "s", value: "1 + 3 = 4", state: "active" },
                { name: "k", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Layer 3 costs 6: 4 + 6 ≤ 10",
          body: "`3·4//2 = 6` boxes for layer 3. `4 + 6 = 10 ≤ 10` - it fits exactly, with nothing to spare.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "boxes in layer k",
              values: [1, 3, 6, 10],
              states: { 0: "found", 1: "found", 2: "compare", 3: "muted" },
            },
            {
              kind: "calc",
              left: "4 + 6",
              op: "≤",
              right: "10",
              result: "True",
              verdict: "match",
              verdictText: "layer 3 fits exactly",
            },
          ],
        },
        {
          title: "Build layer 3: s = 10, k = 4",
          body:
            "`s = 4 + 6 = 10` and `k = 4`. The three complete layers form a staircase whose floor is a triangle of side 3 - `3·4//2 = 6` boxes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "boxes in layer k",
              values: [1, 3, 6, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted" },
            },
            { kind: "calc", left: "3 × 4", op: "//", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "s", value: "4 + 6 = 10", state: "active" },
                { name: "k", value: "4", state: "active" },
              ],
            },
            {
              kind: "matrix",
              label: "floor layer (side 3)",
              rows: [
                [1, 1, 1],
                [1, 1, 0],
                [1, 0, 0],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
              },
              caption: "6 floor boxes = 1 + 2 + 3",
            },
          ],
        },
        {
          title: "Layer 4 costs 10: 10 + 10 > 10",
          body:
            "The next layer would need `4·5//2 = 10` more boxes, but `10 + 10 = 20 > 10`. The condition is false, so the pyramid stops growing.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "boxes in layer k",
              values: [1, 3, 6, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare" },
            },
            {
              kind: "calc",
              left: "10 + 10",
              op: "≤",
              right: "10",
              result: "False",
              verdict: "too-big",
              verdictText: "20 > 10 → stop",
            },
          ],
        },
        {
          title: "Step back: k = 4 − 1 = 3",
          body:
            "`k` was already incremented after the last successful layer, so undo that: `k = 3` complete layers were really built.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "k (complete layers)", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Floor count: 3·4//2 = 6",
          body:
            "The boxes touching the floor are the bottom layer of the pyramid: `ans = k(k+1)/2 = 3·4//2 = 6`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3 × 4", op: "//", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "ans", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Leftover loop: 10 < 10 is false",
          body:
            "All 10 boxes are placed, so the second loop never runs and `ans` stays 6.\n\nIf `n` were 13, it would add floor boxes one at a time: the j-th extra floor box supports j more boxes, so `s` would grow 10 → 11 → 13 and `ans` 6 → 7 → 8.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "10", op: "<", right: "10", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "s", value: "10" },
                { name: "n", value: "10" },
                { name: "ans", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body: "Six boxes touch the floor - the best possible arrangement for 10 boxes.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(√n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search the height",
      tagline: "The tetrahedral count only grows - binary search the tallest h, then binary search the extra floor boxes.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, n",
        "while lo < hi:",
        "    mid = (lo + hi + 1) // 2",
        "    if mid * (mid + 1) * (mid + 2) // 6 <= n:",
        "        lo = mid",
        "    else:",
        "        hi = mid - 1",
        "h = lo",
        "remaining = n - h * (h + 1) * (h + 2) // 6",
        "lo, hi = 0, remaining",
        "while lo < hi:                    # smallest d with d(d+1)/2 >= remaining",
        "    mid = (lo + hi) // 2",
        "    if mid * (mid + 1) // 2 >= remaining:",
        "        hi = mid",
        "    else:",
        "        lo = mid + 1",
        "return h * (h + 1) // 2 + lo",
      ],
      code: `def minimum_boxes(n):
    lo, hi = 0, n
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid * (mid + 1) * (mid + 2) // 6 <= n:
            lo = mid
        else:
            hi = mid - 1
    h = lo
    remaining = n - h * (h + 1) * (h + 2) // 6
    lo, hi = 0, remaining
    while lo < hi:
        mid = (lo + hi) // 2
        if mid * (mid + 1) // 2 >= remaining:
            hi = mid
        else:
            lo = mid + 1
    return h * (h + 1) // 2 + lo`,
      steps: [
        {
          title: "Search for the tallest h",
          body:
            "A pyramid of height h uses `C(h) = h(h+1)(h+2)/6` boxes - a strictly increasing function. So the largest h with `C(h) ≤ n` can be binary searched instead of grown layer by layer.\n\nRange: `lo = 0`, `hi = n = 10`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candidate heights h",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 10, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "10" }] },
          ],
        },
        {
          title: "mid = (0 + 10 + 1) // 2 = 5",
          body:
            "Take the **upper** middle so the range always shrinks, even when `lo` and `hi` are adjacent: `(0 + 10 + 1)//2 = 5`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidate heights h",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 5: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 5, tone: "mint" },
                { name: "hi", index: 10, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(0 + 10 + 1)", op: "//", right: "2", result: "5" },
          ],
        },
        {
          title: "C(5) = 35 > 10 → hi = 4",
          body:
            "Five layers need `5·6·7//6 = 35` boxes - more than 10. So `hi = 5 - 1 = 4`, discarding 5..10.\n\nHeights above 5 go too: `C` is increasing, so if 5 is already too many, everything above it is as well.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate heights h",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 5: "out", 6: "out", 7: "out", 8: "out", 9: "out", 10: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "5 × 6 × 7",
              op: "//",
              right: "6",
              result: "35",
              verdict: "too-big",
              verdictText: "35 > 10 → drop 5..10",
            },
          ],
        },
        {
          title: "mid = 2 · C(2) = 4 ≤ 10 → lo = 2",
          body:
            "`(0 + 4 + 1)//2 = 2`. Two layers need `2·3·4//6 = 4 ≤ 10`, so height 2 is reachable - search higher: `lo = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidate heights h",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: {
                0: "out",
                1: "out",
                2: "visited",
                5: "out",
                6: "out",
                7: "out",
                8: "out",
                9: "out",
                10: "out",
              },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2 × 3 × 4",
              op: "//",
              right: "6",
              result: "4",
              verdict: "too-small",
              verdictText: "4 ≤ 10 → try bigger",
            },
          ],
        },
        {
          title: "mid = 3 · C(3) = 10 ≤ 10 → lo = 3",
          body: "`(2 + 4 + 1)//2 = 3`. `3·4·5//6 = 10 ≤ 10` - height 3 fits exactly, so `lo = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidate heights h",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: {
                0: "out",
                1: "out",
                2: "out",
                3: "visited",
                5: "out",
                6: "out",
                7: "out",
                8: "out",
                9: "out",
                10: "out",
              },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3 × 4 × 5",
              op: "//",
              right: "6",
              result: "10",
              verdict: "match",
              verdictText: "10 ≤ 10 → keep 3",
            },
          ],
        },
        {
          title: "mid = 4 · C(4) = 20 > 10 → hi = 3",
          body: "`(3 + 4 + 1)//2 = 4`. Four layers need `4·5·6//6 = 20 > 10`, so `hi = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate heights h",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: {
                0: "out",
                1: "out",
                2: "out",
                4: "out",
                5: "out",
                6: "out",
                7: "out",
                8: "out",
                9: "out",
                10: "out",
              },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4 × 5 × 6",
              op: "//",
              right: "6",
              result: "20",
              verdict: "too-big",
              verdictText: "20 > 10 → drop 4..10",
            },
          ],
        },
        {
          title: "lo == hi = 3 → h = 3",
          body: "The range collapsed to a single value: 3 layers fit (10 boxes) and 4 do not (20 boxes). `h = 3`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate heights h",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: {
                0: "out",
                1: "out",
                2: "out",
                3: "found",
                4: "out",
                5: "out",
                6: "out",
                7: "out",
                8: "out",
                9: "out",
                10: "out",
              },
            },
            { kind: "vars", items: [{ name: "h", value: "3", state: "found" }] },
          ],
        },
        {
          title: "remaining = 10 − 10 = 0",
          body: "Boxes left after the full pyramid: `n - C(h) = 10 - 10 = 0`. They will be spent extending the floor layer.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "10", op: "−", right: "10", result: "0" },
            { kind: "vars", items: [{ name: "remaining", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Second search: [0, 0] is empty",
          body:
            "We need the smallest `d` with `d(d+1)/2 ≥ remaining`. With `remaining = 0`, `lo = hi = 0` already, so the loop never runs and `d = lo = 0`.\n\nWith 3 leftover boxes it would return `d = 2`, because `1 < 3` but `1 + 2 = 3 ≥ 3`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidate d",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "remaining", value: "0" }] },
          ],
        },
        {
          title: "Return 3·4//2 + 0 = 6",
          body:
            "`h(h+1)/2 + d = 6 + 0 = 6`. Two binary searches, each halving its range: O(log n) time and O(1) space.",
          pseudoLine: 17,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "3 × 4", op: "//", right: "2", result: "6" },
            { kind: "answer", label: "return", value: "6", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed-form math",
      tagline: "Invert the tetrahedral and triangular formulas directly - cube root, square root, two corrections.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "h = int((6 * n) ** (1 / 3))       # cube-root guess",
        "if h * (h + 1) * (h + 2) > 6 * n:  # one layer too many?",
        "    h -= 1",
        "n -= h * (h + 1) * (h + 2) // 6   # leftover boxes",
        "d = int((-1 + (1 + 8 * n) ** 0.5) / 2)",
        "if d * (d + 1) // 2 < n:           # floor() may have undershot",
        "    d += 1",
        "return h * (h + 1) // 2 + d",
      ],
      code: `def minimum_boxes(n):
    h = int((6 * n) ** (1 / 3))
    if h * (h + 1) * (h + 2) > 6 * n:
        h -= 1
    n -= h * (h + 1) * (h + 2) // 6
    d = int((-1 + (1 + 8 * n) ** 0.5) / 2)
    if d * (d + 1) // 2 < n:
        d += 1
    return h * (h + 1) // 2 + d`,
      steps: [
        {
          title: "Invert the counting formulas",
          body:
            "Two closed forms replace the loops. Full layers: solve `h(h+1)(h+2)/6 ≤ n`, so `h ≈ ∛(6n)`. Leftover diagonals: solve `d(d+1)/2 ≥ r`, so `d ≈ (−1 + √(1+8r))/2`.\n\nBoth estimates can be off by one because of float rounding, so each gets an integer check.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "vars", items: [{ name: "n", value: "10" }] }],
        },
        {
          title: "Guess h = int(∛60) = 3",
          body:
            "`6n = 60` and `∛60 ≈ 3.91`. Truncating gives the first guess `h = 3`.\n\nCube roots are irrational, so `int` can land one too high - the next step checks that.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "6", op: "×", right: "10", result: "60" },
            { kind: "vars", items: [{ name: "h", value: "int(∛60) = 3", state: "active" }] },
          ],
        },
        {
          title: "Check: 3·4·5 = 60 ≤ 60",
          body:
            "`h(h+1)(h+2) = 3·4·5 = 60` is not greater than `6n = 60`, so `h` stays 3. If it had overshot, `h` would drop by one.\n\nFor `n = 9`: `int(∛54) = 3`, but `3·4·5 = 60 > 54`, so the correction would set `h = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Why the check is needed",
            text: "Floating-point powers are not exact. The integer inequality h(h+1)(h+2) ≤ 6n is always trustworthy, so it repairs the guess.",
          },
          visual: [
            {
              kind: "calc",
              left: "3 × 4 × 5",
              op: "≤",
              right: "60",
              result: "True",
              verdict: "match",
              verdictText: "no correction needed",
            },
            { kind: "vars", items: [{ name: "h", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Leftover boxes: n = 10 − 10 = 0",
          body: "Subtract the full pyramid: `n = n - C(h) = 10 - 10 = 0` boxes remain for the next layer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "10", op: "−", right: "10", result: "0" },
            { kind: "vars", items: [{ name: "remaining", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Diagonal estimate: (−1 + √1)/2 = 0",
          body:
            "The j-th diagonal costs j boxes, so d diagonals cost `d(d+1)/2`. Solving for d: `d ≈ (−1 + √(1+8n))/2 = (−1 + 1)/2 = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "(−1 + √1)", op: "÷", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "d", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Correction: 0·1//2 < 0 is false",
          body:
            "The float estimate is truncated; if it undershot, bump it: `d(d+1)/2 = 0 < 0` is false, so `d` stays 0.\n\nWith 3 leftover boxes: `d = int((−1+√25)/2) = 2` and `2·3//2 = 3 ≥ 3`, no bump either.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0 × 1", op: "//", right: "2", result: "0" },
            { kind: "calc", left: "0", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "Return 6 + 0 = 6",
          body: "`h(h+1)/2 + d = 6 + 0 = 6`. Constant time - no loops at all.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3 × 4", op: "//", right: "2", result: "6" },
            { kind: "answer", label: "return", value: "6", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
