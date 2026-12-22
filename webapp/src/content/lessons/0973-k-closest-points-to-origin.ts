import type { Lesson } from "../../lib/types";

export const kClosestPointsToOrigin: Lesson = {
  question: 973,
  statement:
    "Given an array of `points` where `points[i] = [xi, yi]` is a point on the X-Y plane and an integer `k`, return the `k` points closest to the origin `(0, 0)`. The distance is Euclidean, and the answer may be returned in any order.",
  example: {
    input: "points = [[1,3],[-2,2]], k = 1",
    output: "[[-2,2]]",
    explanation: "1² + 3² = 10, while (-2)² + 2² = 8 - the second point is closer to the origin.",
  },
  tags: ["Array", "Math", "Sorting", "Heap (Priority Queue)", "Quickselect"],
  approaches: [
    {
      id: "sort",
      name: "Sort by distance",
      tagline: "Compute every squared distance, sort the points by it, keep the first k.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "def k_closest(points, k):",
        "    ranked = []",
        "    for x, y in points:",
        "        ranked.append((x*x + y*y, [x, y]))   # compute every distance",
        "    ranked.sort()                            # smallest distance first",
        "    return [p for _, p in ranked[:k]]         # keep the first k",
      ],
      code: `def k_closest(points, k):
    ranked = []
    for x, y in points:
        ranked.append((x * x + y * y, [x, y]))  # compute every distance
    ranked.sort()                               # smallest distance first
    return [p for _, p in ranked[:k]]            # keep the first k`,
      steps: [
        {
          title: "Compare squared distances, not roots",
          body:
            "The real distance is √(x² + y²). Since √ is increasing, `d1 < d2` exactly when `√d1 < √d2` - so we rank by `d = x² + y²` and never take a square root.\n\nWe trace four points with `k = 2`; each row of the grid is one point.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [-2, 2], [3, 3], [0, 1]],
              caption: "each row is a point [x, y]",
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "[1,3]: d = 1² + 3² = 10",
          body:
            "For the first point, compute the squared distance exactly as the formula says: square each coordinate, then add.\n\n`d = 10` is stored next to the point - the decision of where it ranks comes later.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [-2, 2], [3, 3], [0, 1]],
              states: { "0,0": "active", "0,1": "active" },
              caption: "row 0 = [1,3]",
            },
            { kind: "calc", label: "d = x² + y²", left: "1²", op: "+", right: "3²", result: "10" },
          ],
        },
        {
          title: "[-2,2]: d = (−2)² + 2² = 8",
          body:
            "The sign disappears when squaring: `(-2)² = 4`. Add `2² = 4` and get `d = 8` - already smaller than 10.\n\nNothing is sorted yet; we just record the distance.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [-2, 2], [3, 3], [0, 1]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
              caption: "row 1 = [-2,2]",
            },
            { kind: "calc", label: "d = x² + y²", left: "(−2)²", op: "+", right: "2²", result: "8" },
          ],
        },
        {
          title: "[3,3]: d = 3² + 3² = 18",
          body:
            "`9 + 9 = 18` - the largest so far. Every point gets its distance before any ordering happens.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [-2, 2], [3, 3], [0, 1]],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "active",
                "2,1": "active",
              },
              caption: "row 2 = [3,3]",
            },
            { kind: "calc", label: "d = x² + y²", left: "3²", op: "+", right: "3²", result: "18" },
          ],
        },
        {
          title: "[0,1]: d = 0² + 1² = 1",
          body:
            "`0 + 1 = 1` - the closest point of all. The bars line up all four distances: 10, 8, 18, 1.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [-2, 2], [3, 3], [0, 1]],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "3,0": "active",
                "3,1": "active",
              },
              caption: "row 3 = [0,1]",
            },
            { kind: "calc", label: "d = x² + y²", left: "0²", op: "+", right: "1²", result: "1" },
            {
              kind: "bars",
              label: "all distances",
              values: [10, 8, 18, 1],
              states: { 3: "found" },
              caption: "1 is the smallest",
            },
          ],
        },
        {
          title: "Sort: 1 < 8 < 10 < 18",
          body:
            "`ranked.sort()` orders the `(distance, point)` pairs - first by distance, so the closest point comes first. The small number under each cell is its squared distance.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ranked (sorted)",
              values: ["[0,1]", "[-2,2]", "[1,3]", "[3,3]"],
              indexLabels: [1, 8, 10, 18],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
              caption: "small number = squared distance",
            },
          ],
        },
        {
          title: "Keep the first k = 2",
          body:
            "Slicing `[:k]` takes the two smallest distances: `[[0,1], [-2,2]]`. The order inside the answer does not matter to LeetCode.\n\nWith `k = 1` this would return `[[-2,2]]` - the example from the statement.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: "[[0,1],[-2,2]]", sub: "distances 1 and 8 · any order" },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap of size k",
      tagline: "Keep only k candidates; the root is the farthest kept, ready to be evicted.",
      time: "O(n log k)",
      space: "O(k)",
      pseudocode: [
        "heap = []                     # (−d, point): root = farthest kept",
        "for x, y in points:",
        "    d = x*x + y*y",
        "    heappush(heap, (−d, [x, y]))",
        "    if len(heap) > k:",
        "        heappop(heap)          # drop the farthest kept",
        "return the points left in heap",
      ],
      code: `import heapq

def k_closest(points, k):
    heap = []                       # (-d, point): max-heap by distance
    for x, y in points:
        d = x * x + y * y
        heapq.heappush(heap, (-d, [x, y]))
        if len(heap) > k:
            heapq.heappop(heap)
    return [p for _, p in heap]`,
      steps: [
        {
          title: "Keep only k candidates",
          body:
            "Instead of sorting everything, keep a heap of at most `k` points: the k closest seen so far. Its root is the **farthest** of them - exactly the one to evict when something closer arrives.\n\nPython's `heapq` is a min-heap, so store `-d`: the smallest `-d` is the largest distance.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [-2, 2], [3, 3], [0, 1]],
              caption: "process the rows in order",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "heap size", value: "≤ 2" },
                { name: "stored key", value: "−d" },
              ],
            },
          ],
        },
        {
          title: "[1,3]: d = 10 → push",
          body:
            "Compute `1² + 3² = 10`, then push `(-10, [1,3])`. The heap has 1 item, and `1 > 2` is false - nothing is removed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [-2, 2], [3, 3], [0, 1]],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "calc", label: "d = x² + y²", left: "1²", op: "+", right: "3²", result: "10" },
            { kind: "hash", label: "heap (max-heap)", entries: [{ key: "[1,3]", value: "d = 10 (root)", state: "active" }] },
            { kind: "calc", label: "size check", left: "1", op: ">", right: "2", result: "False", verdict: "too-small", verdictText: "1 ≤ k → keep" },
          ],
        },
        {
          title: "[-2,2]: d = 8 → push",
          body:
            "`(−2)² + 2² = 8`, so push `(-8, [-2,2])`. Size 2 is still not more than k - both points stay.\n\nThe root is now `d = 10`: the farthest of the two.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [-2, 2], [3, 3], [0, 1]],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "d = x² + y²", left: "(−2)²", op: "+", right: "2²", result: "8" },
            {
              kind: "hash",
              label: "heap (max-heap)",
              entries: [
                { key: "[1,3]", value: "d = 10 (root)", state: "active" },
                { key: "[-2,2]", value: "d = 8", state: "new" },
              ],
            },
            { kind: "calc", label: "size check", left: "2", op: ">", right: "2", result: "False", verdict: "too-small", verdictText: "2 ≤ k → keep" },
          ],
        },
        {
          title: "[3,3]: d = 18 → push, size 3",
          body:
            "`3² + 3² = 18` - bigger than both kept distances. Push `(-18, [3,3])`: the heap grows to 3, and `3 > 2` is true, so one point must leave.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [-2, 2], [3, 3], [0, 1]],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "active",
                "2,1": "active",
              },
            },
            { kind: "calc", label: "d = x² + y²", left: "3²", op: "+", right: "3²", result: "18" },
            {
              kind: "hash",
              label: "heap (max-heap)",
              entries: [
                { key: "[3,3]", value: "d = 18 (root)", state: "active" },
                { key: "[-2,2]", value: "d = 8" },
                { key: "[1,3]", value: "d = 10" },
              ],
            },
            { kind: "calc", label: "size check", left: "3", op: ">", right: "2", result: "True", verdict: "too-big", verdictText: "3 > k → pop next" },
          ],
        },
        {
          title: "Pop the root: 18",
          body:
            "`heappop` removes the root - the farthest kept point, `[3,3]` at distance 18. It cannot be in the answer: two kept points are already closer than it.\n\nThe heap is back to 2 items, root `d = 10`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "root vs next", left: "18", op: ">", right: "10", result: "True", verdict: "too-big", verdictText: "farthest kept → discard" },
            {
              kind: "hash",
              label: "heap (max-heap)",
              entries: [
                { key: "[1,3]", value: "d = 10 (root)", state: "active" },
                { key: "[-2,2]", value: "d = 8" },
              ],
            },
            { kind: "vars", items: [{ name: "popped", value: "[3,3] · d = 18", state: "muted" }] },
          ],
        },
        {
          title: "[0,1]: d = 1 → push, size 3",
          body:
            "`0² + 1² = 1` - the closest point yet. Push `(-1, [0,1])`; the heap is 3 again, so `3 > 2` triggers another pop.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [[1, 3], [-2, 2], [3, 3], [0, 1]],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "3,0": "active",
                "3,1": "active",
              },
            },
            { kind: "calc", label: "d = x² + y²", left: "0²", op: "+", right: "1²", result: "1" },
            {
              kind: "hash",
              label: "heap (max-heap)",
              entries: [
                { key: "[1,3]", value: "d = 10 (root)", state: "active" },
                { key: "[-2,2]", value: "d = 8" },
                { key: "[0,1]", value: "d = 1", state: "new" },
              ],
            },
            { kind: "calc", label: "size check", left: "3", op: ">", right: "2", result: "True", verdict: "too-big", verdictText: "3 > k → pop next" },
          ],
        },
        {
          title: "Pop the root: 10",
          body:
            "The root `[1,3]` at distance 10 is the farthest kept, so it leaves. What remains is exactly the two closest points: distances 8 and 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "root vs next", left: "10", op: ">", right: "8", result: "True", verdict: "too-big", verdictText: "farthest kept → discard" },
            {
              kind: "hash",
              label: "heap (max-heap)",
              entries: [
                { key: "[-2,2]", value: "d = 8 (root)", state: "active" },
                { key: "[0,1]", value: "d = 1" },
              ],
            },
            { kind: "vars", items: [{ name: "popped", value: "[1,3] · d = 10", state: "muted" }] },
          ],
        },
        {
          title: "Return the k kept points",
          body:
            "Every point was pushed once and the heap never held more than k + 1 items, so each operation costs `log k` - total `O(n log k)` time and `O(k)` space.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "[[-2,2],[0,1]]", sub: "O(n log k) time · O(k) space · any order" },
          ],
        },
      ],
    },
    {
      id: "quickselect",
      name: "Quickselect",
      tagline: "Partition around a pivot and recurse only into the side containing rank k − 1.",
      time: "O(n) average",
      space: "O(1)",
      pseudocode: [
        "def k_closest(points, k):",
        "    def dist(p):",
        "        return p[0]**2 + p[1]**2",
        "    left, right = 0, len(points) - 1",
        "    while left <= right:",
        "        pivot = dist(points[right])",
        "        i = left",
        "        for j in left..right-1:",
        "            if dist(points[j]) < pivot:",
        "                swap points[i], points[j]; i += 1",
        "        swap points[i], points[right]",
        "        if i == k - 1:",
        "            break",
        "        if i > k - 1:",
        "            right = i - 1",
        "        else:",
        "            left = i + 1",
        "    return points[:k]",
      ],
      code: `def k_closest(points, k):
    def dist(p):
        return p[0] ** 2 + p[1] ** 2

    left, right = 0, len(points) - 1
    while left <= right:
        pivot = dist(points[right])
        i = left
        for j in range(left, right):
            if dist(points[j]) < pivot:
                points[i], points[j] = points[j], points[i]
                i += 1
        points[i], points[right] = points[right], points[i]
        if i == k - 1:
            break
        if i > k - 1:
            right = i - 1
        else:
            left = i + 1
    return points[:k]`,
      steps: [
        {
          title: "Only rank k − 1 matters",
          body:
            "A partition puts the pivot at its final index: everything to its left is smaller, everything to its right is larger. So if index `k − 1` holds the k-th smallest, the first k slots are the answer - the rest may stay unsorted.\n\nStart with the whole range `[0..3]` and target rank `2 − 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1,3]", "[-2,2]", "[3,3]", "[0,1]"],
              indexLabels: [10, 8, 18, 1],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              caption: "small number = d = x² + y²",
            },
            { kind: "calc", label: "target rank", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Pivot = d([0,1]) = 1",
          body:
            "The pivot is the last point in the range: `points[right] = [0,1]`. Compute its distance first: `0² + 1² = 1`.\n\nEverything smaller than 1 will move to its left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1,3]", "[-2,2]", "[3,3]", "[0,1]"],
              indexLabels: [10, 8, 18, 1],
              states: { 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "pivot", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "pivot = d", left: "0²", op: "+", right: "1²", result: "1" },
          ],
        },
        {
          title: "Scan: no distance < 1",
          body:
            "`j` walks `0..2`, comparing each distance with the pivot: `10 < 1` no, `8 < 1` no, `18 < 1` no. Nothing is swapped, so `i` stays 0.\n\n`i` is the next slot for a point smaller than the pivot.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[1,3]", "[-2,2]", "[3,3]", "[0,1]"],
              indexLabels: [10, 8, 18, 1],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "10 < 1", value: "no" },
                { name: "8 < 1", value: "no" },
                { name: "18 < 1", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Swap pivot into index 0",
          body:
            "Place the pivot between the two zones: swap `points[i]` with `points[right]`, so `[0,1]` moves to index 0 and `[1,3]` to index 3.\n\nThe array is now `[[0,1], [-2,2], [3,3], [1,3]]` with distances `[1, 8, 18, 10]`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[0,1]", "[-2,2]", "[3,3]", "[1,3]"],
              indexLabels: [1, 8, 18, 10],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
              caption: "pivot 1 is at its final index",
            },
          ],
        },
        {
          title: "i = 0 < target 1 → search right",
          body:
            "Compare the pivot's final index with the target rank: `0 < 1`. The k-th smallest must be to the right, so the left side is discarded: `left = i + 1 = 1`.",
          pseudoLine: 17,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[0,1]", "[-2,2]", "[3,3]", "[1,3]"],
              indexLabels: [1, 8, 18, 10],
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True", verdict: "too-small", verdictText: "pivot index < target → left = i + 1" },
          ],
        },
        {
          title: "Second pivot = d([1,3]) = 10",
          body:
            "The range is now `[1..3]`, so the pivot is `points[3] = [1,3]`. Compute `1² + 3² = 10` before comparing anything.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[0,1]", "[-2,2]", "[3,3]", "[1,3]"],
              indexLabels: [1, 8, 18, 10],
              states: { 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "pivot", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", label: "pivot = d", left: "1²", op: "+", right: "3²", result: "10" },
          ],
        },
        {
          title: "8 < 10 → i advances to 2",
          body:
            "`j = 1`: the distance 8 is smaller than the pivot 10, so swap `points[1]` with itself and advance `i` to 2.\n\n`j = 2`: `18 < 10` is false - nothing moves.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[0,1]", "[-2,2]", "[3,3]", "[1,3]"],
              indexLabels: [1, 8, 18, 10],
              states: { 1: "compare", 2: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "pivot", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "8", op: "<", right: "10", result: "True", verdict: "match", verdictText: "smaller → keep in the left zone" },
            { kind: "vars", items: [{ name: "18 < 10", value: "no" }] },
          ],
        },
        {
          title: "Swap pivot into index 2",
          body:
            "Swap `points[2]` with `points[3]`: `[3,3]` and `[1,3]` trade places. Distances become `[1, 8, 10, 18]` with the pivot 10 at index 2.\n\nLeft of it: 1 and 8, both smaller. Right: 18.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[0,1]", "[-2,2]", "[1,3]", "[3,3]"],
              indexLabels: [1, 8, 10, 18],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
          ],
        },
        {
          title: "i = 2 > target 1 → search left",
          body:
            "`2 > 1`, so the answer lies in the left part: `right = i − 1 = 1`. The right side is discarded and the range shrinks to `[1..1]`.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[0,1]", "[-2,2]", "[1,3]", "[3,3]"],
              indexLabels: [1, 8, 10, 18],
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "too-big", verdictText: "pivot index > target → right = i − 1" },
          ],
        },
        {
          title: "Third pivot = d([-2,2]) = 8",
          body:
            "The range is a single point, `points[1] = [-2,2]`. Compute `(−2)² + 2² = 8` - it becomes the pivot.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[0,1]", "[-2,2]", "[1,3]", "[3,3]"],
              indexLabels: [1, 8, 10, 18],
              states: { 1: "active" },
              pointers: [{ name: "pivot", index: 1, tone: "mint" }],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", label: "pivot = d", left: "(−2)²", op: "+", right: "2²", result: "8" },
          ],
        },
        {
          title: "i = 1 == target → break",
          body:
            "The scan loop is empty (`range(1, 1)`), the pivot swaps with itself, and `i = 1` now equals `k − 1`. Compare first: `1 == 1` is true → `break`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "points",
              values: ["[0,1]", "[-2,2]", "[1,3]", "[3,3]"],
              indexLabels: [1, 8, 10, 18],
              states: { 1: "found" },
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "rank found → break" },
          ],
        },
        {
          title: "Return the first k points",
          body:
            "`points[:2]` = `[[0,1], [-2,2]]`. Across all partitions only a few comparisons were made - quickselect is `O(n)` on average, with `O(1)` extra space.",
          pseudoLine: 18,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "[[0,1],[-2,2]]", sub: "O(n) average · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
