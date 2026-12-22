import type { Lesson } from "../../lib/types";

export const findKClosestElements: Lesson = {
  question: 658,
  statement:
    "Given a sorted integer array `arr`, and two integers `k` and `x`, return the `k` closest integers to `x` in the array, sorted in ascending order. An integer `a` is closer to `x` than `b` if `|a - x| < |b - x|`; on equal distance, the smaller integer is always preferred.",
  example: {
    input: "arr = [1, 2, 3, 4, 5], k = 4, x = 3",
    output: "[1, 2, 3, 4]",
    explanation:
      "The distances to 3 are 2, 1, 0, 1, 2. The four closest values are 1, 2, 3 and 4 - 5 ties with 1 at distance 2, but 1 is smaller.",
  },
  tags: ["Array", "Binary Search", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "sort-by-distance",
      name: "Sort by distance",
      tagline: "Order everything by (distance, value), keep the first k, then sort those ascending.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "ordered = arr sorted by (|v − x|, v)",
        "closest = ordered[:k]",
        "return sorted(closest)",
      ],
      code: `def find_closest_elements(arr, k, x):
    ordered = sorted(arr, key=lambda v: (abs(v - x), v))
    closest = ordered[:k]
    return sorted(closest)`,
      steps: [
        {
          title: "Distance of every value from 3",
          body:
            "The closest values are simply the ones with the smallest `|v - x|`, so the first thing to do is compute that distance for every element - it is shown under each cell.\n\nWe are looking for the 4 smallest distances.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              indexLabels: ["d=2", "d=1", "d=0", "d=1", "d=2"],
              caption: "d = |v − 3|",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "k", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Ties: 1 vs 5, and 2 vs 4",
          body:
            "1 and 5 are both at distance 2 from 3, and 2 and 4 are both at distance 1. The problem says the smaller value wins a tie - so in each pair the left value must come first.\n\nThat is exactly why the sort key is `(distance, value)` and not just the distance.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare", 1: "compare", 3: "compare", 4: "compare" },
              connectors: [
                { from: 2, to: 0, label: "|1−3| = 2", tone: "muted" },
                { from: 2, to: 4, label: "|5−3| = 2", tone: "muted" },
              ],
            },
            { kind: "calc", label: "1 from 3", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "5 from 3", left: "5", op: "−", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "tie", value: "smaller wins", state: "active" }] },
          ],
        },
        {
          title: "Sorted by (distance, value)",
          body:
            "Sorting gives `[3, 2, 4, 1, 5]` with distances `0, 1, 1, 2, 2`. Notice 2 before 4 and 1 before 5 - the value breaks every tie.\n\nThe k closest elements are now simply the first k of this order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [3, 2, 4, 1, 5],
              indexLabels: ["d=0", "d=1", "d=1", "d=2", "d=2"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Take the first k = 4",
          body:
            "Slice `ordered[:4]` = `[3, 2, 4, 1]`. These are the four closest values - 5 is dropped even though it ties with 1, because 1 is smaller.\n\nBut the slice is in distance order, not ascending order.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [3, 2, 4, 1, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "4" },
                { name: "dropped", value: "5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Sort the slice → [1, 2, 3, 4]",
          body:
            "The last sort restores ascending order: `[3, 2, 4, 1]` becomes `[1, 2, 3, 4]`.\n\nTotal cost: O(n log n) for the sorts - correct and short, but it ignores that `arr` was already sorted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 4]", sub: "the 4 closest values, ascending" },
          ],
        },
      ],
    },
    {
      id: "bisect-two-pointers",
      name: "Binary search + two pointers",
      tagline: "Find where x belongs, then grow a window outward, always taking the closer side.",
      time: "O(log n + k)",
      space: "O(1)",
      pseudocode: [
        "i = first index with arr[i] >= x",
        "left, right = i - 1, i",
        "while k > 0:",
        "    if right is out of bounds or (left is in bounds and |arr[left] − x| <= |arr[right] − x|):",
        "        left -= 1",
        "    else:",
        "        right += 1",
        "    k -= 1",
        "return arr[left + 1 : right]",
      ],
      code: `import bisect
def find_closest_elements(arr, k, x):
    i = bisect.bisect_left(arr, x)
    left, right = i - 1, i
    while k:
        if right >= len(arr) or (left >= 0 and abs(arr[left] - x) <= abs(arr[right] - x)):
            left -= 1
        else:
            right += 1
        k -= 1
    return arr[left + 1:right]`,
      steps: [
        {
          title: "Split the array at x = 3",
          body:
            "`bisect_left` finds the first index whose value is >= 3 - that is index 2. Everything before it is < 3, everything from it on is >= 3.\n\nThe k closest elements must come from around this split, so it is the natural starting point.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "i", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pointers on both sides of the split",
          body:
            "`left` starts just left of the split (index 1, value 2) and `right` just right of it (index 2, value 3).\n\nEach round takes whichever side is closer - the window between the pointers is the answer being built.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "k = 4: distances 1 and 0",
          body:
            "Compute both candidate distances before choosing anything: `|2 - 3| = 1` on the left and `|3 - 3| = 0` on the right.\n\nThe right value is exactly x, so it is as close as possible.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "|arr[left] − x|", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "|arr[right] − x|", left: "3", op: "−", right: "3", result: "0" },
          ],
        },
        {
          title: "1 <= 0 is false → take right",
          body:
            "The condition is `left distance <= right distance`: `1 <= 0` is False, so the right value is closer. `right` advances to 3 and `k` drops to 3.\n\n(Both guards were checked first: `right` is in bounds and `left >= 0`.)",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 2: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 2 },
            },
            {
              kind: "calc",
              left: "1",
              op: "<=",
              right: "0",
              result: "False",
              verdict: "too-big",
              verdictText: "1 > 0 → right is closer",
            },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "k = 3: distances 1 and 1",
          body:
            "New candidates: `left` is still 2, `right` is now 4. `|2 - 3| = 1` and `|4 - 3| = 1` - a perfect tie.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 1: "compare", 2: "found", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "|arr[left] − x|", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "|arr[right] − x|", left: "4", op: "−", right: "3", result: "1" },
          ],
        },
        {
          title: "1 <= 1 is true → take left",
          body:
            "Because the test is `<=`, a tie goes to the left side - and since `arr` is sorted, the left value is always the smaller one. `left` becomes 0 and `k` becomes 2.\n\nThe taken window grows to `[1..2]` = values 2 and 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "calc",
              left: "1",
              op: "<=",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "tie → the smaller (left) value wins",
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "k = 2: distances 2 and 1",
          body:
            "Candidates are now 1 on the left and 4 on the right: `|1 - 3| = 2` versus `|4 - 3| = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare", 1: "found", 2: "found", 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "|arr[left] − x|", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "|arr[right] − x|", left: "4", op: "−", right: "3", result: "1" },
          ],
        },
        {
          title: "2 <= 1 is false → take right",
          body:
            "4 is closer than 1, so `right` advances to 4 and `k` drops to 1. The window `[1..3]` now holds 2, 3 and 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 1: "found", 2: "found", 3: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              left: "2",
              op: "<=",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "2 > 1 → right is closer",
            },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "k = 1: distances 2 and 2",
          body:
            "Last round: `|1 - 3| = 2` versus `|5 - 3| = 2`. Another tie - exactly where the tie-break rule matters.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "|arr[left] − x|", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "|arr[right] − x|", left: "5", op: "−", right: "3", result: "2" },
          ],
        },
        {
          title: "2 <= 2 is true → take left",
          body:
            "Tie again, so the left value 1 is taken: `left` becomes -1 and `k` reaches 0. The final window is `[0..3]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
              pointers: [{ name: "right", index: 4, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              left: "2",
              op: "<=",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "tie → left wins",
            },
            { kind: "vars", items: [{ name: "k", value: "0" }] },
          ],
        },
        {
          title: "Return arr[0:4]",
          body:
            "`arr[left + 1:right]` = `arr[0:4]` = `[1, 2, 3, 4]` - already ascending, because the window is a slice of the sorted input.\n\nEach round moves exactly one pointer inward and only k rounds happen: O(log n) to find the split plus O(k) to expand.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
              window: { from: 0, to: 3 },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 4]", sub: "O(log n + k) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "binary-search-window",
      name: "Binary search the window start",
      tagline: "The answer is always a k-long window - binary search which start index is best by comparing its two edges.",
      time: "O(log(n − k) + k)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, n − k",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if x − arr[mid] > arr[mid + k] − x:",
        "        lo = mid + 1",
        "    else:",
        "        hi = mid",
        "return arr[lo : lo + k]",
      ],
      code: `def find_closest_elements(arr, k, x):
    lo, hi = 0, len(arr) - k
    while lo < hi:
        mid = (lo + hi) // 2
        if x - arr[mid] > arr[mid + k] - x:
            lo = mid + 1
        else:
            hi = mid
    return arr[lo:lo + k]`,
      steps: [
        {
          title: "The answer is one of n − k + 1 windows",
          body:
            "Any answer is a contiguous block of `k` elements: if two values are chosen, everything between them is at least as close. With `n = 5` and `k = 4` only two windows exist - starting at 0 (`[1..4]`) or at 1 (`[2..5]`).\n\nSo binary search the **start index** in `[0, n - k]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "n − k", value: "1" },
                { name: "x", value: "3" },
                { name: "k", value: "4" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 1) // 2 = 0",
          body: "Probe the middle start: `mid = 0`, so the window under test is `arr[0:4] = [1, 2, 3, 4]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "mint" },
                { name: "hi", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "(0 + 1)", op: "//", right: "2", result: "0" },
          ],
        },
        {
          title: "Left edge distance: 3 − 1 = 2",
          body:
            "Compare the window starting at `mid` with the one starting at `mid + 1`: they share `arr[mid + 1 .. mid + k - 1]`, so only two edges differ. First compute how far the left edge is from x.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare", 4: "muted" },
              pointers: [{ name: "mid", index: 0, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "x − arr[mid]", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Right edge distance: 5 − 3 = 2",
          body:
            "Then the right edge of the shifted window, `arr[mid + k] = 5`: its distance is `5 - 3 = 2`.\n\nBoth gaps are now computed - only now can we decide.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare", 4: "compare" },
              pointers: [{ name: "mid", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "arr[mid + k] − x", left: "5", op: "−", right: "3", result: "2" },
          ],
        },
        {
          title: "2 > 2 is false → hi = 0",
          body:
            "The test asks whether dropping the left edge costs more than dropping the right edge: `2 > 2` is False, so shifting right is not strictly better. Keep the left window: `hi = mid = 0`.\n\nUsing strict `>` means a tie keeps the left window, which holds the smaller values - exactly the tie-break rule.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "lo == hi → return arr[0:4]",
          body:
            "The range collapsed to a single start, 0, so the best window is `arr[0:4] = [1, 2, 3, 4]`.\n\nOnly one probe was needed: O(log(n - k)) iterations, and the slice is already sorted.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "answer",
              label: "return",
              value: "[1, 2, 3, 4]",
              sub: "O(log(n − k) + k) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
