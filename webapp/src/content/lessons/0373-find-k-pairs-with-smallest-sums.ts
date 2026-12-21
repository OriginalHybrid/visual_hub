import type { Lesson } from "../../lib/types";

export const findKPairsWithSmallestSums: Lesson = {
  question: 373,
  statement:
    "You are given two integer arrays `nums1` and `nums2` sorted in non-decreasing order, and an integer `k`. A pair `(u, v)` consists of one element from `nums1` and one element from `nums2`. Return the `k` pairs with the smallest sums.",
  example: {
    input: "nums1 = [1,7,11], nums2 = [2,4,6], k = 3",
    output: "[[1,2],[1,4],[1,6]]",
    explanation: "The 9 sums are 3, 5, 7, 9, 11, 13, 13, 15, 17 - the three smallest all come from pairing 1 with 2, 4 and 6.",
  },
  tags: ["Array", "Heap (Priority Queue)", "Sorting"],
  approaches: [
    {
      id: "all-pairs-sort",
      name: "All pairs, then sort",
      tagline: "Build every pair, sort by sum, keep the first k.",
      time: "O(n·m log(n·m))",
      space: "O(n·m)",
      pseudocode: [
        "pairs = []",
        "for a in nums1:",
        "    for b in nums2:",
        "        pairs.append((a + b, [a, b]))",
        "pairs.sort()   # by sum, smallest first",
        "return [pair for _, pair in pairs[:k]]",
      ],
      code: `def k_smallest_pairs(nums1, nums2, k):
    pairs = []
    for a in nums1:
        for b in nums2:
            pairs.append((a + b, [a, b]))
    pairs.sort()
    return [pair for _, pair in pairs[:k]]`,
      steps: [
        {
          title: "All 9 pairs are candidates",
          body:
            "Every element of `nums1` can pair with every element of `nums2`: with 3 × 3 there are **9** possible pairs, and the brute force simply lists them all.\n\nThe grid is the whole pair space - row `i` is `nums1[i]`, column `j` is `nums2[j]`, and each cell holds their sum. Nothing has been examined yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums1", values: [1, 7, 11] },
            { kind: "array", label: "nums2", values: [2, 4, 6] },
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "row i = nums1[i] · col j = nums2[j] · cell = nums1[i] + nums2[j]",
            },
            {
              kind: "vars",
              items: [
                { name: "n × m", value: "3 × 3 = 9" },
                { name: "k", value: "3" },
                { name: "pairs", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Row 0: 1 + [2, 4, 6]",
          body:
            "Fix `a = 1` and walk `b` across `nums2`. Each sum is computed and stored with its pair: `1 + 2 = 3`, `1 + 4 = 5`, `1 + 6 = 7`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums1", values: [1, 7, 11], states: { 0: "active" } },
            { kind: "array", label: "nums2", values: [2, 4, 6], states: { 0: "visited", 1: "visited", 2: "visited" } },
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "active",
                "0,1": "active",
                "0,2": "active",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "pairs · pair → sum",
              entries: [
                { key: "[1, 2]", value: "3" },
                { key: "[1, 4]", value: "5" },
                { key: "[1, 6]", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Row 1: 7 + [2, 4, 6]",
          body:
            "Next `a = 7`: the sums 9, 11 and 13 join the list. It is no longer sorted - pairs were appended in scan order, not in sum order.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums1", values: [1, 7, 11], states: { 0: "visited", 1: "active" } },
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "pairs · pair → sum",
              entries: [
                { key: "[1, 2]", value: "3" },
                { key: "[1, 4]", value: "5" },
                { key: "[1, 6]", value: "7" },
                { key: "[7, 2]", value: "9", state: "new" },
                { key: "[7, 4]", value: "11", state: "new" },
                { key: "[7, 6]", value: "13", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 2: 11 + [2, 4, 6]",
          body:
            "Last row: 13, 15 and 17. All 9 pairs are collected now - and two different pairs share the sum 13, so the sum alone does not identify a pair.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums1", values: [1, 7, 11], states: { 0: "visited", 1: "visited", 2: "active" } },
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            { kind: "vars", items: [{ name: "pairs", value: "9", state: "active" }] },
          ],
        },
        {
          title: "Sort by sum",
          body:
            "`pairs.sort()` compares the tuples - first the sum, then the pair itself to break ties. The order becomes 3, 5, 7, 9, 11, 13, 13, 15, 17.\n\nThe two 13s are ordered `[7, 6]` before `[11, 2]` because Python compares the lists when the sums are equal.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "pairs · sorted by sum",
              entries: [
                { key: "[1, 2]", value: "3" },
                { key: "[1, 4]", value: "5" },
                { key: "[1, 6]", value: "7" },
                { key: "[7, 2]", value: "9" },
                { key: "[7, 4]", value: "11" },
                { key: "[7, 6]", value: "13" },
                { key: "[11, 2]", value: "13" },
                { key: "[11, 4]", value: "15" },
                { key: "[11, 6]", value: "17" },
              ],
            },
          ],
        },
        {
          title: "Take the first k = 3",
          body:
            "Slice `pairs[:k]`: the three smallest sums are 3, 5 and 7, giving `[[1,2],[1,4],[1,6]]`.\n\nCorrect - but 9 pairs were built and sorted to answer with 3. For two arrays of 10⁴ elements that is 10⁸ pairs.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Sorting dominates: n·m pairs, each comparison O(log(n·m)). The heap approaches below never materialise the full grid.",
          },
          visual: [
            {
              kind: "hash",
              label: "pairs · sorted by sum",
              entries: [
                { key: "[1, 2]", value: "3", state: "found" },
                { key: "[1, 4]", value: "5", state: "found" },
                { key: "[1, 6]", value: "7", state: "found" },
                { key: "[7, 2]", value: "9", state: "muted" },
                { key: "[7, 4]", value: "11", state: "muted" },
                { key: "[7, 6]", value: "13", state: "muted" },
                { key: "[11, 2]", value: "13", state: "muted" },
                { key: "[11, 4]", value: "15", state: "muted" },
                { key: "[11, 6]", value: "17", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "[[1,2],[1,4],[1,6]]", sub: "sums 3, 5, 7" },
          ],
        },
      ],
    },
    {
      id: "row-heads-heap",
      name: "Heap of row heads",
      tagline: "Each row is already sorted - merge the rows with a min-heap instead of sorting everything.",
      time: "O(n + k log n)",
      space: "O(n)",
      pseudocode: [
        "heap = [(nums1[i] + nums2[0], i, 0) for i in range(n)]",
        "heapify(heap)",
        "result = []",
        "while heap and len(result) < k:",
        "    total, i, j = heappop(heap)",
        "    result.append([nums1[i], nums2[j]])",
        "    if j + 1 < m:",
        "        heappush(heap, (nums1[i] + nums2[j+1], i, j+1))",
        "return result",
      ],
      code: `from heapq import heapify, heappop, heappush
def k_smallest_pairs(nums1, nums2, k):
    heap = [(a + nums2[0], i, 0) for i, a in enumerate(nums1)]
    heapify(heap)
    result = []
    while heap and len(result) < k:
        total, i, j = heappop(heap)
        result.append([nums1[i], nums2[j]])
        if j + 1 < len(nums2):
            heappush(heap, (nums1[i] + nums2[j + 1], i, j + 1))
    return result`,
      steps: [
        {
          title: "Each row is already sorted",
          body:
            "For a fixed `i`, the sums `nums1[i] + nums2[0]`, `nums1[i] + nums2[1]`, ... only grow, because `nums2` is sorted. So row `i` is a sorted stream, and the smallest untaken pair overall is always the head of some row.\n\nThat turns the problem into merging `n` sorted lists - exactly what a min-heap does best.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums1", values: [1, 7, 11] },
            { kind: "array", label: "nums2", values: [2, 4, 6] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "m", value: "3" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Compute the three row heads",
          body:
            "Before pushing anything, compute each row's head: `1 + 2 = 3`, `7 + 2 = 9`, `11 + 2 = 13`.\n\nRight now only these three pairs can be the global minimum.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "active",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "active",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "active",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "the frontier: one cell per row, the first untaken pair",
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", left: "7", op: "+", right: "2", result: "9" },
            { kind: "calc", left: "11", op: "+", right: "2", result: "13" },
          ],
        },
        {
          title: "Heap holds the heads",
          body:
            "`heapify` arranges the entries so the smallest sum sits on top: 3, then 9, then 13.\n\nEach entry is `(sum, i, j)` - the sum decides the order, the indices let us push that row's next value later.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [
                { key: "3", value: "(0, 0)", state: "active" },
                { key: "9", value: "(1, 0)" },
                { key: "13", value: "(2, 0)" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Pop 3 → [1, 2]",
          body:
            "The minimum is 3, so pop it and append its pair: `[nums1[0], nums2[0]] = [1, 2]`.\n\nThat was safe: every other pair is at least as large as some row head, and 3 is the smallest head.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "active",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "active",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [
                { key: "9", value: "(1, 0)", state: "active" },
                { key: "13", value: "(2, 0)" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[[1, 2]]" }] },
          ],
        },
        {
          title: "Push row 0's next: 1 + 4 = 5",
          body:
            "Row 0 still has untaken pairs, and its next one is `(0, 1)`. Compute `1 + 4 = 5` and push `(5, 0, 1)`.\n\nRow 0's head is now 5, so it can compete for the minimum again.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "active",
                "0,2": "muted",
                "1,0": "active",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "active",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [
                { key: "5", value: "(0, 1)", state: "new" },
                { key: "9", value: "(1, 0)" },
                { key: "13", value: "(2, 0)" },
              ],
            },
          ],
        },
        {
          title: "Pop 5 → [1, 4]",
          body: "5 beats 9 and 13, so it is the new minimum. Pop it and append: `[1, 4]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "muted",
                "1,0": "active",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "active",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [
                { key: "9", value: "(1, 0)", state: "active" },
                { key: "13", value: "(2, 0)" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[[1, 2], [1, 4]]" }] },
          ],
        },
        {
          title: "Push 1 + 6 = 7",
          body: "Push `(0, 2)`: `1 + 6 = 7`. The heap now holds 7, 9 and 13.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "6", result: "7" },
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "active",
                "1,0": "active",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "active",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [
                { key: "7", value: "(0, 2)", state: "new" },
                { key: "9", value: "(1, 0)" },
                { key: "13", value: "(2, 0)" },
              ],
            },
          ],
        },
        {
          title: "Pop 7 → [1, 6], k reached",
          body:
            "Pop 7 and append `[1, 6]`. The result now holds k = 3 pairs, so the `while` condition fails and the loop ends - even though 9 and 13 are still in the heap.\n\nThe next push is skipped as well: `j + 1 = 3` is not `< m`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [
                { key: "9", value: "(1, 0)", state: "muted" },
                { key: "13", value: "(2, 0)", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[[1, 2], [1, 4], [1, 6]]" }] },
          ],
        },
        {
          title: "Return the three pairs",
          body:
            "The heap always held the smallest possible next pair, so the k pops are exactly the k smallest sums: `[[1,2],[1,4],[1,6]]`.\n\nAt most k pops and k pushes, each O(log n) - and 6 of the 9 pairs were never looked at.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "[[1,2],[1,4],[1,6]]", sub: "O(n + k log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "lazy-heap",
      name: "Lazy heap",
      tagline: "Open a row only when the row above it is consumed - the heap never holds more than min(n, m, k) entries.",
      time: "O(k log(min(n, m, k)))",
      space: "O(min(n, m, k))",
      pseudocode: [
        "heap = []",
        "if nums1 and nums2:",
        "    heappush(heap, (nums1[0] + nums2[0], 0, 0))",
        "result = []",
        "while heap and len(result) < k:",
        "    total, i, j = heappop(heap)",
        "    result.append([nums1[i], nums2[j]])",
        "    if j + 1 < m:",
        "        heappush(heap, (nums1[i] + nums2[j + 1], i, j + 1))",
        "    if j == 0 and i + 1 < n:",
        "        heappush(heap, (nums1[i + 1] + nums2[0], i + 1, 0))",
        "return result",
      ],
      code: `from heapq import heappop, heappush
def k_smallest_pairs(nums1, nums2, k):
    heap = []
    if nums1 and nums2:
        heappush(heap, (nums1[0] + nums2[0], 0, 0))
    result = []
    while heap and len(result) < k:
        total, i, j = heappop(heap)
        result.append([nums1[i], nums2[j]])
        if j + 1 < len(nums2):
            heappush(heap, (nums1[i] + nums2[j + 1], i, j + 1))
        if j == 0 and i + 1 < len(nums1):
            heappush(heap, (nums1[i + 1] + nums2[0], i + 1, 0))
    return result`,
      steps: [
        {
          title: "Only the corner is needed at first",
          body:
            "The global minimum pair is always `(0, 0)` - both arrays are sorted, so nothing can beat the two smallest elements. The lazy heap starts with just that one entry.\n\nIt follows a rule: a row is only 'opened' once its predecessor's head has been consumed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "active",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "only the top-left pair is reachable at the start",
            },
            { kind: "vars", items: [{ name: "heap", value: "[]" }] },
          ],
        },
        {
          title: "Push the corner: 1 + 2 = 3",
          body: "Compute the sum before pushing: `1 + 2 = 3`, so the heap holds `(3, 0, 0)`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [{ key: "3", value: "(0, 0)", state: "active" }],
            },
          ],
        },
        {
          title: "Pop 3 → [1, 2]",
          body: "Pop the only entry - it is the global minimum - and append `[1, 2]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "muted",
                "0,2": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            { kind: "hash", label: "min-heap · sum → (i, j)", entries: [], emptyHint: "3 was popped - empty again" },
            { kind: "vars", items: [{ name: "result", value: "[[1, 2]]" }] },
          ],
        },
        {
          title: "Push the right neighbor: 1 + 4 = 5",
          body:
            "After popping `(i, j)`, the next candidate in the same row is `(i, j+1)`. Compute `1 + 4 = 5` and push it.\n\nSame row-head idea as before, but only for the row we are actually consuming.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "active",
                "0,2": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [{ key: "5", value: "(0, 1)", state: "new" }],
            },
          ],
        },
        {
          title: "j was 0, so open row 1: 7 + 2 = 9",
          body:
            "We just took a row's very first element (`j == 0`), so the next row's head becomes reachable. Compute `7 + 2 = 9` and push `(9, 1, 0)`.\n\nRows 2+ stay unopened - their heads are at least 13 and cannot be needed before 9.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "7", op: "+", right: "2", result: "9" },
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "active",
                "0,2": "muted",
                "1,0": "active",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [
                { key: "5", value: "(0, 1)" },
                { key: "9", value: "(1, 0)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 5 → [1, 4]",
          body: "5 is the heap minimum. Pop it and append `[1, 4]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "muted",
                "1,0": "active",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [{ key: "9", value: "(1, 0)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[[1, 2], [1, 4]]" }] },
          ],
        },
        {
          title: "Push 1 + 6 = 7 - no new row",
          body:
            "Push `(0, 2)` with sum `1 + 6 = 7`. Here `j = 1 ≠ 0`, so the second `if` fails and no new row is opened - row 1 is already in the heap.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "6", result: "7" },
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "active",
                "1,0": "active",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [
                { key: "7", value: "(0, 2)", state: "new" },
                { key: "9", value: "(1, 0)" },
              ],
            },
          ],
        },
        {
          title: "Pop 7 → [1, 6], k reached",
          body:
            "Pop 7 and append `[1, 6]`. The result has 3 = k pairs, so the loop stops.\n\nThe heap never held more than 2 entries - that is the whole point: space is O(min(n, m, k)) instead of O(n).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "sum grid",
              rows: [
                [3, 5, 7],
                [9, 11, 13],
                [13, 15, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "min-heap · sum → (i, j)",
              entries: [{ key: "9", value: "(1, 0)", state: "muted" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[[1, 2], [1, 4], [1, 6]]" }] },
          ],
        },
        {
          title: "Return the three pairs",
          body:
            "Same three pairs, but the heap only ever touched what it needed: the corner, then two neighbors. The reference solution even swaps the arrays first so the shorter one is `nums1`, keeping the heap at min(n, m, k) entries.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[1,2],[1,4],[1,6]]",
              sub: "O(k log(min(n, m, k))) time · O(min(n, m, k)) space",
            },
          ],
        },
      ],
    },
  ],
};
