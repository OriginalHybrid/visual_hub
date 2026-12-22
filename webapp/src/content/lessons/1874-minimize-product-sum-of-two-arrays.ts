import type { Lesson } from "../../lib/types";

export const minimizeProductSumOfTwoArrays: Lesson = {
  question: 1874,
  statement:
    "The product sum of two arrays of length `n` is the sum of the products of their corresponding elements. You may rearrange `nums1` and `nums2` in any order. Return the minimum possible product sum.",
  example: {
    input: "nums1 = [5,3,4,2], nums2 = [4,2,2,5]",
    output: "40",
    explanation:
      "Sort nums1 = [2,3,4,5] and nums2 = [5,4,2,2], then pair by position: 2*5 + 3*4 + 4*2 + 5*2 = 40.",
  },
  tags: ["Array", "Two Pointers", "Greedy", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force permutations",
      tagline: "Fix nums1 and try every ordering of nums2, keeping the smallest total.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "best = infinity",
        "for perm in permutations(nums2):",
        "    total = sum(nums1[i] * perm[i])",
        "    best = min(best, total)",
        "return best",
      ],
      code: `from itertools import permutations
def min_product_sum(nums1, nums2):
    best = float("inf")
    for perm in permutations(nums2):
        total = sum(a * b for a, b in zip(nums1, perm))
        best = min(best, total)
    return best`,
      steps: [
        {
          title: "Fix nums1, shuffle nums2",
          body:
            "Every possible pairing can be reached by keeping `nums1` in place and permuting `nums2` - so the search only needs to iterate over `4! = 24` orderings here.\n\n`best` starts at infinity, ready to absorb the first total.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums1", values: [5, 3, 4, 2] },
            { kind: "array", label: "nums2", values: [4, 2, 2, 5] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "infinity" },
                { name: "permutations", value: "4! = 24" },
              ],
            },
          ],
        },
        {
          title: "First permutation: [4,2,2,5]",
          body:
            "The first ordering is `nums2` as given. Multiply position by position: `5*4 = 20`, `3*2 = 6`, `4*2 = 8`, `2*5 = 10`.\n\nAdd them up: `20 + 6 + 8 + 10 = 44`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "position-wise pairing",
              rows: [
                [5, 3, 4, 2],
                [4, 2, 2, 5],
              ],
              caption: "row 1 = nums1, row 2 = current permutation of nums2",
            },
            { kind: "calc", label: "total", left: "20 + 6 + 8", op: "+", right: "10", result: "44" },
          ],
        },
        {
          title: "best = min(∞, 44) = 44",
          body: "The first total becomes the benchmark: `best = 44`. Every later permutation must beat it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "products",
              values: [20, 6, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "best", value: "44", state: "new" }] },
          ],
        },
        {
          title: "Next permutation: [5,4,2,2]",
          body:
            "Products: `5*5 = 25`, `3*4 = 12`, `4*2 = 8`, `2*2 = 4` - total `25 + 12 + 8 + 4 = 49`.\n\nWorse than 44, so the benchmark does not move.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "position-wise pairing",
              rows: [
                [5, 3, 4, 2],
                [5, 4, 2, 2],
              ],
            },
            { kind: "calc", label: "total", left: "25 + 12 + 8", op: "+", right: "4", result: "49", verdict: "too-big", verdictText: "49 > 44" },
          ],
        },
        {
          title: "best stays 44",
          body: "`min(44, 49) = 44` - nothing changes.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [{ kind: "vars", items: [{ name: "best", value: "44", state: "muted" }] }],
        },
        {
          title: "A better permutation: [2,4,2,5]",
          body:
            "Products: `5*2 = 10`, `3*4 = 12`, `4*2 = 8`, `2*5 = 10` - total `10 + 12 + 8 + 10 = 40`.\n\nThis is smaller than 44, so the benchmark finally drops.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "position-wise pairing",
              rows: [
                [5, 3, 4, 2],
                [2, 4, 2, 5],
              ],
            },
            { kind: "calc", label: "total", left: "10 + 12 + 8", op: "+", right: "10", result: "40", verdict: "match", verdictText: "40 < 44" },
          ],
        },
        {
          title: "best = 40",
          body: "`min(44, 40) = 40`. The remaining permutations cannot do better, so the loop ends with 40.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [{ kind: "vars", items: [{ name: "best", value: "40", state: "found" }] }],
        },
        {
          title: "All 24 permutations checked",
          body:
            "The brute force is correct but checks `n!` orderings, each costing `n` multiplications - hopeless beyond tiny inputs.\n\nThe next approach uses structure instead of exhaustion.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Factorial growth",
            text: "n = 10 already means 3.6 million permutations; n = 20 is astronomically more.",
          },
          visual: [{ kind: "answer", label: "return", value: "40", sub: "minimum over all 24 permutations" }],
        },
      ],
    },
    {
      id: "sort-and-pair",
      name: "Sort and pair",
      tagline: "Smallest with largest: sort one array up, the other down, then multiply.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums1.sort()",
        "nums2.sort(reverse=True)",
        "total = 0",
        "for a, b in zip(nums1, nums2):",
        "    total += a * b",
        "return total",
      ],
      code: `def min_product_sum(nums1, nums2):
    nums1.sort()
    nums2.sort(reverse=True)
    total = 0
    for a, b in zip(nums1, nums2):
        total += a * b
    return total`,
      steps: [
        {
          title: "Sort nums1 ascending",
          body:
            "To minimize the sum we want the biggest elements of one array to meet the smallest of the other. Ordering both arrays makes that pairing a simple positional match.\n\nFirst: `[5,3,4,2]` becomes `[2,3,4,5]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "array", label: "nums1 sorted", values: [2, 3, 4, 5] }],
        },
        {
          title: "Sort nums2 descending",
          body: "Second: `[4,2,2,5]` becomes `[5,4,2,2]` - the big values move to the left.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "array", label: "nums2 sorted down", values: [5, 4, 2, 2] }],
        },
        {
          title: "Line them up",
          body:
            "Now position `i` holds the `i`-th smallest of `nums1` next to the `i`-th largest of `nums2` - the most extreme values meet.\n\n`zip` walks the two arrays together, so each column is one pair.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [2, 3, 4, 5],
                [5, 4, 2, 2],
              ],
              states: { "0,0": "active", "1,0": "active" },
              caption: "each column is one pair (a, b)",
            },
          ],
        },
        {
          title: "Pair 1: 2 × 5 = 10",
          body: "The smallest of nums1 meets the largest of nums2: `2 * 5 = 10`. `total` starts at 10.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [2, 3, 4, 5],
                [5, 4, 2, 2],
              ],
              states: { "0,0": "active", "1,0": "active" },
            },
            { kind: "calc", left: "2", op: "×", right: "5", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10" }] },
          ],
        },
        {
          title: "Pair 2: 3 × 4 = 12",
          body: "`total += 3 * 4`, so `total = 10 + 12 = 22`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [2, 3, 4, 5],
                [5, 4, 2, 2],
              ],
              states: { "0,1": "active", "1,1": "active" },
            },
            { kind: "calc", left: "3", op: "×", right: "4", result: "12" },
            { kind: "vars", items: [{ name: "total", value: "22" }] },
          ],
        },
        {
          title: "Pair 3: 4 × 2 = 8",
          body: "`total += 4 * 2`, so `total = 22 + 8 = 30`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [2, 3, 4, 5],
                [5, 4, 2, 2],
              ],
              states: { "0,2": "active", "1,2": "active" },
            },
            { kind: "calc", left: "4", op: "×", right: "2", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "30" }] },
          ],
        },
        {
          title: "Pair 4: 5 × 2 = 10",
          body: "The largest of nums1 meets the smallest of nums2: `total = 30 + 10 = 40`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [2, 3, 4, 5],
                [5, 4, 2, 2],
              ],
              states: { "0,3": "active", "1,3": "active" },
            },
            { kind: "calc", left: "5", op: "×", right: "2", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "40", state: "found" }] },
          ],
        },
        {
          title: "Why this pairing is optimal",
          body:
            "Suppose two pairs had `a_i < a_j` and `b_i < b_j`. Swapping their partners lowers the total by `(a_i − a_j)(b_i − b_j) > 0`, so an optimal pairing can never contain such a pair.\n\nThat forces sorted-ascending against sorted-descending. Two sorts and one pass: O(n log n).",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "The rearrangement inequality",
            text: "For any two sequences, the dot product is minimized when one is sorted ascending and the other descending - and maximized when both go the same way.",
          },
          visual: [{ kind: "answer", label: "return", value: "40", sub: "O(n log n) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
