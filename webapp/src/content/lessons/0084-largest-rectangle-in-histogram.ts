import type { Lesson } from "../../lib/types";

export const largestRectangleInHistogram: Lesson = {
  question: 84,
  statement:
    "Given an array of integers `heights` representing a histogram where every bar is 1 unit wide, return the area of the largest rectangle that fits entirely inside it. A rectangle may cover several bars, but its height is capped by the shortest bar it covers.",
  example: {
    input: "heights = [2,1,5,6,2,3]",
    output: "10",
    explanation: "The bars at indices 2 and 3 are 5 and 6 tall - a rectangle of height 5 across both has area 5 × 2 = 10.",
  },
  tags: ["Array", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every left/right pair, track the shortest bar, keep the best area.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    min_h = heights[i]",
        "    for j in i..n-1:",
        "        min_h = min(min_h, heights[j])",
        "        area = min_h * (j - i + 1)",
        "        best = max(best, area)",
        "return best",
      ],
      code: `def largest_rectangle_area(heights):
    best = 0
    for i in range(len(heights)):
        min_h = heights[i]
        for j in range(i, len(heights)):
            min_h = min(min_h, heights[j])
            area = min_h * (j - i + 1)
            best = max(best, area)
    return best`,
      steps: [
        {
          title: "Every rectangle is a bar span",
          body:
            "A rectangle in a histogram is pinned between a left bar `i` and a right bar `j`. Its width is `j - i + 1`, and its height is the **shortest** bar inside - one short bar cuts the top off.\n\nSo the brute force fixes `i`, grows `j`, and keeps the running minimum. `best` remembers the largest area seen.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              pointers: [{ name: "i", index: 0 }],
              caption: "6 bars, each 1 unit wide",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: 2 × 1",
          body:
            "The first span is just the bar at index 0. `min_h = 2` and the width is 1.\n\n`2 × 1 = 2`, so `best` becomes 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "area = min_h × width", left: "2", op: "×", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "min_h", value: "2" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "j = 1: the 1 caps it",
          body:
            "Extend to the bar of height 1. The span [0..1] can only be 1 tall - the short bar wins - and it is 2 wide.\n\n`min(2, 1) = 1`, then `1 × 2 = 2`: the same area, so `best` stays 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "new minimum", left: "min(2, 1)", op: "→", right: "min_h", result: "1" },
            { kind: "calc", label: "area", left: "1", op: "×", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 1: the 1 spans everything",
          body:
            "Now the left edge is the 1 at index 1. Nothing in [1..5] is shorter, so `min_h` stays 1 while `j` walks to the end.\n\nThe widest span has width 5: `1 × 5 = 5`, a new best.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 0: "out", 1: "active", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "area", left: "1", op: "×", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "new" }] },
          ],
        },
        {
          title: "i = 2: 5 and 6 give 10",
          body:
            "Start at the 5: `j = 2` gives `5 × 1 = 5`, then `j = 3` extends over the 6 and the minimum stays 5.\n\nWidth 2: `5 × 2 = 10` - the best so far.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "new minimum", left: "min(5, 6)", op: "→", right: "min_h", result: "5" },
            { kind: "calc", label: "area", left: "5", op: "×", right: "2", result: "10" },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "The 2 flattens the span",
          body:
            "Extending over the 2 drops `min_h` to 2. With width 3: `2 × 3 = 6`. One more step, `j = 5`, gives width 4 and `2 × 4 = 8`.\n\nBoth are below 10, so `best` does not move.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 2: "visited", 3: "visited", 4: "active", 5: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "new minimum", left: "min(2, 3)", op: "→", right: "min_h", result: "2" },
            { kind: "calc", label: "area at j = 5", left: "2", op: "×", right: "4", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "10" }] },
          ],
        },
        {
          title: "Every start checked → 10",
          body:
            "`i = 4` gives `2 × 1 = 2` and `2 × 2 = 4`; `i = 5` gives `3 × 1 = 3`. All 21 spans of 6 bars are done.\n\nThe answer is 10 - but the nested loops touch O(n²) spans.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The cost",
            text: "n(n+1)/2 spans for n bars. At n = 100,000 that is 5 billion checks - the next approaches avoid most of them.",
          },
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 2: "found", 3: "found" },
              caption: "the 5 × 2 rectangle",
            },
            { kind: "answer", label: "return", value: "10", sub: "brute force · O(n²)" },
          ],
        },
      ],
    },
    {
      id: "divide-and-conquer",
      name: "Divide and conquer",
      tagline: "The shortest bar splits the range: rectangles that use it are measured once, the rest recurse on each side.",
      time: "O(n log n) average, O(n²) worst",
      space: "O(n) recursion",
      pseudocode: [
        "solve(lo, hi):",
        "    if lo > hi: return 0",
        "    mid = index of the shortest bar in lo..hi",
        "    best = heights[mid] * (hi - lo + 1)",
        "    left = solve(lo, mid - 1)",
        "    right = solve(mid + 1, hi)",
        "    return max(best, left, right)",
        "return solve(0, n - 1)",
      ],
      code: `def largest_rectangle_area(heights):
    def solve(lo, hi):
        if lo > hi:
            return 0
        mid = lo
        for k in range(lo, hi + 1):
            if heights[k] < heights[mid]:
                mid = k
        best = heights[mid] * (hi - lo + 1)
        left = solve(lo, mid - 1)
        right = solve(mid + 1, hi)
        return max(best, left, right)
    return solve(0, len(heights) - 1)`,
      steps: [
        {
          title: "Split at the shortest bar",
          body:
            "Any rectangle either **contains** the shortest bar of the range or lies entirely on one side of it. If it contains that bar, its height is exactly the bar and its width is the whole range - one candidate in O(1).\n\nThe rest is solved recursively on the left and right parts. The only real work is finding the minimum.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              caption: "range [0..5]",
            },
            {
              kind: "vars",
              items: [
                { name: "range", value: "[0..5]" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "solve(0,5): shortest is 1",
          body:
            "Scanning the range, the bar at index 1 (height 1) is the minimum. It splits the work into [0..0] and [2..5].\n\nEvery rectangle that contains it is at most 1 tall.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "shortest", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "5" },
                { name: "mid", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Spanning candidate: 1 × 6",
          body:
            "The rectangle containing bar 1 can be 1 tall and 6 wide - the entire range.\n\n`1 × 6 = 6` is the first candidate for `best`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 0: "visited", 1: "active", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "calc", label: "spanning rectangle", left: "1", op: "×", right: "6", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Right half [2..5]: 2 × 4",
          body:
            "The right range holds 5, 6, 2, 3. Its shortest bar is the 2 at index 4, so the spanning rectangle is 2 tall and 4 wide.\n\n`2 × 4 = 8` beats 6.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active", 5: "visited" },
              pointers: [{ name: "shortest", index: 4 }],
            },
            { kind: "calc", label: "spanning rectangle", left: "2", op: "×", right: "4", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Left of 4: [2..3] → 10",
          body:
            "The range [2..3] is 5 and 6; the shortest is the 5 at index 2, width 2.\n\n`5 × 2 = 10` - a new best.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 0: "out", 1: "out", 2: "active", 3: "visited", 4: "out", 5: "out" },
              pointers: [{ name: "shortest", index: 2 }],
            },
            { kind: "calc", label: "spanning rectangle", left: "5", op: "×", right: "2", result: "10" },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Inside it: [3..3] → 6",
          body:
            "Bar 3 alone is 6 tall and 1 wide: `6 × 1 = 6`. Below 10, so `best` stays.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "out", 5: "out" },
            },
            { kind: "calc", label: "spanning rectangle", left: "6", op: "×", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "10" }] },
          ],
        },
        {
          title: "Right of 4: [5..5] → 3",
          body:
            "The single bar 3 gives `3 × 1 = 3`.\n\nEmpty ranges - like the left part of bar 0, `solve(0, -1)` - hit the base case and return 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "active" },
            },
            { kind: "calc", label: "spanning rectangle", left: "3", op: "×", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "10" }] },
          ],
        },
        {
          title: "Max of the candidates: 10",
          body:
            "The candidates were 6 (whole range), 2 ([0..0]), 8 ([2..5]), 10 ([2..3]), 6 ([3..3]) and 3 ([5..5]).\n\n`max` bubbles 10 to the top. Average work is O(n log n), but sorted heights degrade it to O(n²) - every split then peels off one bar.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 2: "found", 3: "found" },
              caption: "the winning 5 × 2 rectangle",
            },
            { kind: "answer", label: "return", value: "10", sub: "divide & conquer · O(n log n) average" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Keep taller-and-taller bars on a stack; the first shorter bar settles every taller one in one sweep.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack, best = [], 0",
        "for i in 0..n:                    # i = n is a sentinel",
        "    h = heights[i] if i < n else 0",
        "    while stack and heights[stack[-1]] >= h:",
        "        height = heights[stack.pop()]",
        "        width = i - (stack[-1] if stack else -1) - 1",
        "        best = max(best, height * width)",
        "    stack.append(i)",
        "return best",
      ],
      code: `def largest_rectangle_area(heights):
    stack, best = [], 0
    for i in range(len(heights) + 1):
        h = heights[i] if i < len(heights) else 0
        while stack and heights[stack[-1]] >= h:
            height = heights[stack.pop()]
            left = stack[-1] if stack else -1
            width = i - left - 1
            best = max(best, height * width)
        stack.append(i)
    return best`,
      steps: [
        {
          title: "Bars waiting for a right wall",
          body:
            "Keep the indices of bars with **increasing heights** on a stack. When a shorter bar arrives, every taller bar on the stack has just found its right wall - pop it and settle its area immediately.\n\nA sentinel 0 at index n flushes whatever is left at the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
            },
            { kind: "stack", label: "stack (indices)", items: [] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 0: push the first bar",
          body:
            "The 2 at index 0 waits on the stack for a shorter bar on its right. Nothing to pop yet.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack (indices)", items: [{ value: "0 · h=2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 2 ≥ 1 → pop",
          body:
            "The new bar is 1, shorter than the 2 on top. The popped 2 can never extend past index 1, so its width is `1 - (-1) - 1 = 1`.\n\n`2 × 1 = 2` → `best = 2`. Then the 1 is pushed.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "≥", right: "1", result: "True", verdictText: "pop index 0" },
            { kind: "calc", label: "area, width = 1", left: "2", op: "×", right: "1", result: "2" },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 · h=1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 2: push the 5",
          body:
            "`1 < 5`, so nothing pops - the wall keeps rising. Stack from bottom: index 1 (height 1), index 2 (height 5).",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "1 · h=1" }, { value: "2 · h=5", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 3: push the 6",
          body:
            "`5 < 6` again. The stack now holds heights 1, 5, 6 - each bar is taller than the one below it, so none of them has met a shorter bar yet.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "1 · h=1" }, { value: "2 · h=5" }, { value: "3 · h=6", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 4: pop the 6",
          body:
            "The 2 at index 4 is shorter than the 6 on top. Pop index 3: its left wall is index 2, so `width = 4 - 2 - 1 = 1`.\n\n`6 × 1 = 6` → `best = 6`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 3: "compare", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "area, width = 1", left: "6", op: "×", right: "1", result: "6" },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "1 · h=1" }, { value: "2 · h=5", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "6", state: "new" }] },
          ],
        },
        {
          title: "i = 4: pop the 5",
          body:
            "The 5 is still taller than 2. Its left wall is index 1, so `width = 4 - 1 - 1 = 2` - it reaches from bar 2 to bar 3.\n\n`5 × 2 = 10` → `best = 10`. This is the answer rectangle.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why the width is exact",
            text: "Everything between the popped index and its left wall is at least as tall, and index 4 is the first shorter bar on the right - so this rectangle cannot grow.",
          },
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "area, width = 2", left: "5", op: "×", right: "2", result: "10" },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 · h=1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "10", state: "found" }] },
          ],
        },
        {
          title: "i = 4, 5: push 2 then 3",
          body:
            "After the pops the 2 is pushed at index 4. Then `2 < 3`, so the 3 joins too. Stack by index: 1, 4, 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "1 · h=1" }, { value: "4 · h=2" }, { value: "5 · h=3", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "10" }] },
          ],
        },
        {
          title: "i = 6 sentinel: flush the stack",
          body:
            "Index 6 does not exist - `h = 0` forces every remaining bar out.\n\nPop 5: `3 × 1 = 3`. Pop 4: `2 × 4 = 8`. Pop 1: `1 × 6 = 6`. None beats 10.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 1: "compare", 4: "compare", 5: "compare" },
            },
            {
              kind: "stack",
              label: "stack before the flush",
              items: [
                { value: "1 · h=1", state: "compare" },
                { value: "4 · h=2", state: "compare" },
                { value: "5 · h=3", state: "compare" },
              ],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "pop 5", value: "3 × 1 = 3" },
                { name: "pop 4", value: "2 × 4 = 8" },
                { name: "pop 1", value: "1 × 6 = 6" },
                { name: "best", value: "10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 10",
          body:
            "Every bar is pushed once and popped once - at most 2n stack operations. O(n) time, O(n) space.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 5, 6, 2, 3],
              states: { 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "10", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
