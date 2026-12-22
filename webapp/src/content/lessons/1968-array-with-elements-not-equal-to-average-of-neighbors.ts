import type { Lesson } from "../../lib/types";

export const arrayWithElementsNotEqualToAverageOfNeighbors: Lesson = {
  question: 1968,
  statement:
    "Given an array `nums` of distinct integers, rearrange it so that no element equals the average of its neighbors: for every `1 <= i < n - 1`, `nums[i] != (nums[i - 1] + nums[i + 1]) / 2`. Return any rearrangement that satisfies this.",
  example: {
    input: "nums = [1,2,3,4,5]",
    output: "[1,2,4,5,3]",
    explanation:
      "i = 1: (1 + 4) / 2 = 2.5 ≠ 2; i = 2: (2 + 5) / 2 = 3.5 ≠ 4; i = 3: (4 + 3) / 2 = 3.5 ≠ 5. Any valid rearrangement is accepted - [1,4,2,5,3] works too.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "brute-permutations",
      name: "Brute force",
      tagline: "Try every permutation and keep the first one where no middle element is an average.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "for each permutation perm of nums:",
        "    ok = True",
        "    for i from 1 to n-2:",
        "        if 2 * perm[i] == perm[i-1] + perm[i+1]:",
        "            ok = False; break",
        "    if ok: return perm",
      ],
      code: `from itertools import permutations

def rearrange_array(nums):
    for perm in permutations(nums):
        ok = True
        for i in range(1, len(perm) - 1):
            if 2 * perm[i] == perm[i - 1] + perm[i + 1]:
                ok = False
                break
        if ok:
            return list(perm)`,
      steps: [
        {
          title: "Candidate 1: [1,2,3,4,5]",
          body:
            "`permutations()` hands us orderings one at a time, starting with the original array. We test each one and return the first that survives.\n\nFor every middle index we check `2 * perm[i] != perm[i-1] + perm[i+1]` - doubling both sides avoids fractions.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3, 4, 5],
              caption: "candidate 1 of 5! = 120 orderings",
            },
            { kind: "vars", items: [{ name: "ok", value: "True" }] },
          ],
        },
        {
          title: "i = 1: add the neighbors",
          body:
            "The inner loop starts at the first middle index. Its neighbors are `perm[0] = 1` and `perm[2] = 3`.\n\nAdd them first: 1 + 3 = 4.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "neighbor sum", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "Double the middle: 2 × 2",
          body:
            "Now the other side of the comparison: `2 * perm[1] = 2 × 2 = 4`.\n\nIt equals the neighbor sum, so `perm[1]` is exactly the average - the `if` is true.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "2 × middle",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "equals the neighbor sum 4",
            },
          ],
        },
        {
          title: "Reject this permutation",
          body:
            "Set `ok = False` and `break` out of the inner loop - one bad index is enough.\n\nThe array itself is untouched; only the verdict changes.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "out", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "active" }] },
          ],
        },
        {
          title: "Candidate 2: [1,2,3,5,4]",
          body:
            "The next permutation differs only in the tail, so `i = 1` sees the same three values: 1 + 3 = 4 = 2 × 2. It is rejected again.\n\nWe keep walking the orderings in lexicographic order.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 3, 5, 4],
              states: { 0: "compare", 1: "active", 2: "compare" },
            },
            {
              kind: "calc",
              label: "same i = 1 check",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "still equals 1 + 3",
            },
          ],
        },
        {
          title: "Candidate 3: [1,2,4,3,5]",
          body:
            "Now the third element changes to 4, so the `i = 1` comparison is no longer tied.\n\nThis candidate gets a fresh scan from left to right.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 4, 3, 5],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "i = 1: 1 + 4 = 5 vs 4",
          body:
            "Neighbors sum to 5, while `2 × perm[1] = 4`. Not equal, so we keep this permutation and move to `i = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 4, 3, 5],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "neighbor sum", left: "1", op: "+", right: "4", result: "5" },
            { kind: "calc", label: "2 × middle", left: "2", op: "×", right: "2", result: "4", verdict: "too-small", verdictText: "4 ≠ 5" },
          ],
        },
        {
          title: "i = 2: 2 + 3 = 5 vs 8",
          body:
            "Next middle index: neighbors 2 and 3 sum to 5, while the doubled middle is `2 × 4 = 8`.\n\n8 ≠ 5, so we continue.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 4, 3, 5],
              states: { 1: "compare", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "neighbor sum", left: "2", op: "+", right: "3", result: "5" },
            { kind: "calc", label: "2 × middle", left: "2", op: "×", right: "4", result: "8", verdict: "too-big", verdictText: "8 ≠ 5" },
          ],
        },
        {
          title: "i = 3: 4 + 5 = 9 vs 6",
          body:
            "Last middle index: neighbors 4 and 5 sum to 9, while `2 × 3 = 6`.\n\n6 ≠ 9 - every index passed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 4, 3, 5],
              states: { 2: "compare", 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "neighbor sum", left: "4", op: "+", right: "5", result: "9" },
            { kind: "calc", label: "2 × middle", left: "2", op: "×", right: "3", result: "6", verdict: "too-small", verdictText: "6 ≠ 9" },
          ],
        },
        {
          title: "Return [1,2,4,3,5]",
          body:
            "`ok` is still True after the loop, so line 11 returns this permutation.\n\nThat took 3 candidates here, but the worst case visits all n! orderings - hopeless for n = 10⁵.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "perm",
              values: [1, 2, 4, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[1,2,4,3,5]", sub: "first valid permutation · O(n! · n)" },
          ],
        },
      ],
    },
    {
      id: "sort-swap-adjacent",
      name: "Sort + swap adjacent",
      tagline: "Sort once, then swap neighbors in pairs so every middle value is a strict peak or valley.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "def rearrange_array(nums):",
        "    sort nums ascending",
        "    for i = 0, 2, 4, ... while i+1 < n:",
        "        swap nums[i] and nums[i+1]",
        "    return nums",
      ],
      code: `def rearrange_array(nums):
    nums = sorted(nums)
    for i in range(0, len(nums) - 1, 2):
        nums[i], nums[i + 1] = nums[i + 1], nums[i]
    return nums`,
      steps: [
        {
          title: "Sort ascending",
          body:
            "Sorting lines the values up from smallest to largest.\n\nAfter this the array is ordered, and the loop will swap neighbors in pairs.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              caption: "sorted",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Swap the pair (1, 2)",
          body:
            "The loop takes `i = 0` first and swaps `nums[0]` with `nums[1]`: 1 and 2 trade places.\n\nEvery even-indexed value moves one step right.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3, 4, 5],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "swap", tone: "amber" }],
            },
          ],
        },
        {
          title: "Swap the pair (3, 4)",
          body:
            "`i` jumps by 2, so the next pair is `nums[2] = 3` and `nums[3] = 4`.\n\nThey swap too.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3, 5],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 3, label: "swap", tone: "amber" }],
            },
          ],
        },
        {
          title: "i = 4: no partner left",
          body:
            "The loop needs `i + 1 < n`. With `i = 4` the partner would be index 5, which does not exist, so the loop stops.\n\n5 keeps its place at the end.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3, 5],
              states: { 4: "muted" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "i + 1", value: "5" }, { name: "n", value: "5" }] },
          ],
        },
        {
          title: "Spot-check i = 1",
          body:
            "Neighbors 2 and 4 sum to 6, while the doubled middle is `2 × 1 = 2`.\n\n2 ≠ 6, so the middle is not their average - exactly what the pattern promises.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3, 5],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "neighbor sum", left: "2", op: "+", right: "4", result: "6" },
            {
              kind: "calc",
              label: "2 × middle",
              left: "2",
              op: "×",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 ≠ 6",
            },
          ],
        },
        {
          title: "Return [2,1,4,3,5]",
          body:
            "Why is it safe in general? Odd indices hold a value smaller than both neighbors, even indices one larger than both - strictly, because the values are distinct. A value strictly below (or above) both neighbors can never equal their average.\n\nSo the array can be returned as it is.",
          pseudoLine: 5,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Peak / valley pattern",
            text: "small < large > small < large ... every middle element is either a strict peak or a strict valley.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3, 5],
              states: { 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[2,1,4,3,5]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "split-halves-interleave",
      name: "Split halves + interleave",
      tagline: "Deal the sorted small half and large half alternately: every middle becomes a strict peak or valley.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "def rearrange_array(nums):",
        "    sort nums ascending",
        "    half = ceil(n / 2)",
        "    small, large = nums[:half], nums[half:]",
        "    result = []",
        "    for i in range(len(large)):",
        "        result += [small[i], large[i]]",
        "    if len(small) > len(large):",
        "        result.append(small[-1])",
        "    return result",
      ],
      code: `def rearrange_array(nums):
    nums = sorted(nums)
    half = (len(nums) + 1) // 2
    small, large = nums[:half], nums[half:]
    result = []
    for i in range(len(large)):
        result += [small[i], large[i]]
    if len(small) > len(large):
        result.append(small[-1])
    return result`,
      steps: [
        {
          title: "Sort ascending",
          body: "Same start: order the values from smallest to largest.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [{ kind: "array", label: "nums", values: [1, 2, 3, 4, 5] }],
        },
        {
          title: "half = ceil(5 / 2) = 3",
          body:
            "The first half gets the extra slot when n is odd, so `half = (n + 1) // 2 = 3`.\n\nThat is where the two slices will be cut.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            { kind: "vars", items: [{ name: "half", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Small [1,2,3], large [4,5]",
          body:
            "Slice at `half`: the first 3 values are the small half, the last 2 the large half.\n\nBecause the array is sorted and the values are distinct, every small value is strictly less than every large value.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active", 4: "active" },
              window: { from: 0, to: 2 },
              caption: "window = small half",
            },
            {
              kind: "vars",
              items: [
                { name: "small", value: "[1,2,3]" },
                { name: "large", value: "[4,5]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 0: append 1 then 4",
          body:
            "One iteration deals one card from each half: `small[0] = 1`, then `large[0] = 4`.\n\nResult so far: [1,4].",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "visited", 4: "muted" },
            },
            { kind: "array", label: "result", values: [1, 4] },
          ],
        },
        {
          title: "i = 1: append 2 then 5",
          body:
            "Same move: `small[1] = 2`, then `large[1] = 5`.\n\nResult so far: [1,4,2,5].",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "visited", 4: "visited" },
            },
            { kind: "array", label: "result", values: [1, 4, 2, 5] },
          ],
        },
        {
          title: "One small value left: 3",
          body:
            "`len(small) = 3` but `len(large) = 2`, so the loop already did its 2 rounds. The trailing `if` appends the leftover.\n\nFinal: [1,4,2,5,3].",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited", 4: "visited" },
            },
            { kind: "array", label: "result", values: [1, 4, 2, 5, 3] },
          ],
        },
        {
          title: "Return and verify",
          body:
            "Why it works: the result alternates small, large, small, large... so every odd position holds a large value and every even one a small value - and each is strictly on one side of both neighbors, never the average.\n\nCheck i = 2: neighbors 4 and 5 average to 4.5, while the middle is 2.",
          pseudoLine: 10,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Same idea as sort + swap",
            text: "Both approaches build an alternating peak/valley pattern; this one makes the invariant obvious by construction.",
          },
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 4, 2, 5, 3],
              states: { 1: "found", 2: "active", 3: "found" },
            },
            { kind: "calc", label: "neighbor sum", left: "4", op: "+", right: "5", result: "9" },
            { kind: "calc", label: "average", left: "9", op: "÷", right: "2", result: "4.5", verdict: "too-big", verdictText: "4.5 ≠ middle 2" },
            { kind: "answer", label: "return", value: "[1,4,2,5,3]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
