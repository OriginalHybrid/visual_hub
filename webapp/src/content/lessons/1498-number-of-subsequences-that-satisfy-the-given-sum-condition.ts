import type { Lesson } from "../../lib/types";

export const numSubseq: Lesson = {
  question: 1498,
  statement:
    "Given an array `nums` and an integer `target`, count the non-empty subsequences of `nums` whose minimum element plus maximum element is at most `target`. Return the count modulo `10^9 + 7`.",
  example: {
    input: "nums = [3,5,6,7], target = 9",
    output: "4",
    explanation: "[3], [3,5], [3,6] and [3,5,6] are the only subsequences whose min + max stays at most 9.",
  },
  tags: ["Array", "Two Pointers", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "enumerate-subsets",
      name: "Enumerate every subset",
      tagline: "Walk all 2^n − 1 non-empty subsets and keep the ones whose min + max fits.",
      time: "O(n · 2^n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for mask from 1 to 2^n - 1:",
        "    picked = elements whose bit is set",
        "    if min(picked) + max(picked) <= target:",
        "        total += 1",
        "return total",
      ],
      code: `def num_subseq(nums, target):
    n = len(nums)
    total = 0
    for mask in range(1, 1 << n):
        picked = [nums[i] for i in range(n) if mask >> i & 1]
        if min(picked) + max(picked) <= target:
            total += 1
    return total`,
      steps: [
        {
          title: "Enumerate all 15 subsets",
          body:
            "A subsequence is exactly a choice of indexes, so a bitmask from `1` to `2^4 - 1` covers every non-empty one: bit `i` set means `nums[i]` is picked.\n\nFor each mask we take the picked values and look at their minimum and maximum.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "9" },
                { name: "masks", value: "15" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mask 1 = {3}: 3 + 3 = 6 ✓",
          body:
            "Mask 1 picks only index 0. The minimum and maximum are both 3, so `3 + 3 = 6 ≤ 9` - it counts.\n\n`total` becomes 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 6, 7],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
              caption: "picked: index 0",
            },
            { kind: "calc", label: "min + max", left: "3", op: "+", right: "3", result: "6", verdict: "match", verdictText: "6 ≤ 9 → count it" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "mask 2 = {5}: 5 + 5 = 10 ✗",
          body:
            "Mask 2 picks index 1 only. Now `5 + 5 = 10 > 9`, so this subset is rejected.\n\n`total` stays 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 6, 7],
              states: { 0: "muted", 1: "compare", 2: "muted", 3: "muted" },
              caption: "picked: index 1",
            },
            { kind: "calc", label: "min + max", left: "5", op: "+", right: "5", result: "10", verdict: "too-big", verdictText: "10 > 9 → reject" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "mask 3 = {3,5}: 3 + 5 = 8 ✓",
          body:
            "Mask 3 picks indexes 0 and 1. The minimum is 3 and the maximum is 5: `3 + 5 = 8 ≤ 9`.\n\n`total` becomes 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
              caption: "picked: indexes 0, 1",
            },
            { kind: "calc", label: "min + max", left: "3", op: "+", right: "5", result: "8", verdict: "match", verdictText: "8 ≤ 9 → count it" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "new" }] },
          ],
        },
        {
          title: "mask 5 = {3,6}: 3 + 6 = 9 ✓",
          body:
            "Mask 4 = {6} was rejected (`6 + 6 = 12`). Mask 5 picks indexes 0 and 2: `3 + 6 = 9 ≤ 9`.\n\n`total` becomes 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 6, 7],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted" },
              caption: "picked: indexes 0, 2",
            },
            { kind: "calc", label: "min + max", left: "3", op: "+", right: "6", result: "9", verdict: "match", verdictText: "9 ≤ 9 → count it" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "new" }] },
          ],
        },
        {
          title: "mask 7 = {3,5,6}: 3 + 6 = 9 ✓",
          body:
            "Mask 6 = {5,6} was rejected (`5 + 6 = 11`). Mask 7 picks indexes 0, 1, 2 - the min is 3 and the max is 6: `3 + 6 = 9 ≤ 9`.\n\n`total` becomes 4.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted" },
              caption: "picked: indexes 0, 1, 2",
            },
            { kind: "calc", label: "min + max", left: "3", op: "+", right: "6", result: "9", verdict: "match", verdictText: "9 ≤ 9 → count it" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Masks 8-15 all fail → 4",
          body:
            "Every remaining mask contains index 3 (value 7), and the minimum is at least 3, so `min + max ≥ 3 + 7 = 10 > 9` - all eight are rejected.\n\nExponential time is far too slow for `n = 100,000`; the next approaches count whole families of subsets at once.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 5, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "out" },
              caption: "any subset containing 7 is too large",
            },
            { kind: "answer", label: "return", value: "4" },
          ],
        },
      ],
    },
    {
      id: "sort-binary-search",
      name: "Sort + binary search",
      tagline: "Fix the minimum, binary-search the largest allowed maximum, and count its subsets with a power of two.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort nums",
        "pow2[c] = 2^c for c = 0..n",
        "total = 0",
        "for i from 0 to n-1:",
        "    j = last index with nums[i] + nums[j] <= target",
        "    if j >= i:",
        "        total += 2^(j - i)",
        "return total",
      ],
      code: `from bisect import bisect_right
def num_subseq(nums, target):
    nums.sort()
    n = len(nums)
    MOD = 10**9 + 7
    pow2 = [1] * (n + 1)
    for i in range(1, n + 1):
        pow2[i] = pow2[i - 1] * 2 % MOD
    total = 0
    for i in range(n):
        j = bisect_right(nums, target - nums[i]) - 1
        if j >= i:
            total = (total + pow2[j - i]) % MOD
    return total`,
      steps: [
        {
          title: "Sort first",
          body:
            "Sorting turns the condition into something monotone: for a fixed minimum `nums[i]`, every element to its right is at least as large, so the valid maximums form one contiguous block.\n\nFor `[3,5,6,7]` the order is already sorted.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [3, 5, 6, 7] },
          ],
        },
        {
          title: "Precompute powers of two",
          body:
            "Once the minimum is `nums[i]` and the largest allowed maximum sits at index `j`, every subset of the `j - i` elements strictly between them can be freely included.\n\nThat gives `2^(j - i)` subsequences, so cache all powers up to `n` first: `[1, 2, 4, 8, 16]`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "array", label: "pow2", values: [1, 2, 4, 8, 16], caption: "pow2[c] = 2^c mod 1e9+7" },
          ],
        },
        {
          title: "i = 0: search limit 9 − 3 = 6",
          body:
            "Fix the minimum `nums[0] = 3`. A partner may be at most `9 - 3 = 6`, and `bisect_right` finds where 6 would be inserted: position 3, after the 6.\n\nSo `j = 3 - 1 = 2` - the last usable maximum is 6 at index 2.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [3, 5, 6, 7],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "limit = target − nums[i]", left: "9", op: "−", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "bisect_right", value: "3" }, { name: "j", value: "2" }] },
          ],
        },
        {
          title: "i = 0: add 2^2 = 4",
          body:
            "Since `j = 2 ≥ i = 0`, add `pow2[2 - 0] = 4`: the subsequences [3], [3,5], [3,6] and [3,5,6].\n\nThese are exactly all valid subsequences whose minimum is 3, counted in one shot.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [3, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "pow2[j − i]", left: "2", op: "^", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "new" }] },
          ],
        },
        {
          title: "i = 1: j = 0 < 1 → skip",
          body:
            "Minimum 5 needs a partner at most `9 - 5 = 4`. Only 3 qualifies, at index 0 - but index 0 is left of `i`, and the maximum can never sit before the minimum.\n\nSo `j = 0 < i = 1`: nothing is added.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [3, 5, 6, 7],
              states: { 0: "compare", 1: "active", 2: "muted", 3: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "limit = target − nums[i]", left: "9", op: "−", right: "5", result: "4" },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "j >= i?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "i = 2 and i = 3: also skipped",
          body:
            "For `i = 2` (value 6) the limit is 3 and `j = 0`; for `i = 3` (value 7) the limit is 2 and `j = -1` (no element is small enough).\n\nBoth are below their `i`, so neither adds anything.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [3, 5, 6, 7],
              states: { 0: "compare", 1: "out", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "i → j",
              entries: [
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "-1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "One sort plus `n` binary searches: `O(n log n)` time, and `O(n)` space for the power table. Much better than enumerating subsets.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "only i = 0 contributed" }],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Shrink the window from both ends: a fit at (left, right) counts 2^(right − left) subsequences at once.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort nums",
        "pow2[c] = 2^c for c = 0..n-1",
        "total = 0",
        "left, right = 0, n - 1",
        "while left <= right:",
        "    if nums[left] + nums[right] <= target:",
        "        total += 2^(right - left)",
        "        left += 1",
        "    else:",
        "        right -= 1",
        "return total",
      ],
      code: `def num_subseq(nums, target):
    nums.sort()
    n = len(nums)
    MOD = 10**9 + 7
    pow2 = [1] * n
    for i in range(1, n):
        pow2[i] = pow2[i - 1] * 2 % MOD
    total = 0
    left, right = 0, n - 1
    while left <= right:
        if nums[left] + nums[right] <= target:
            total = (total + pow2[right - left]) % MOD
            left += 1
        else:
            right -= 1
    return total`,
      steps: [
        {
          title: "Sort and build pow2",
          body:
            "Same preparation as before: sort so that indexes order the values, and precompute `pow2[c] = 2^c` for `c = 0..n-1`.\n\nNow `[3,5,6,7]` with `pow2 = [1, 2, 4, 8]`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [3, 5, 6, 7] },
            { kind: "array", label: "pow2", values: [1, 2, 4, 8] },
          ],
        },
        {
          title: "Set the window: left 0, right 3",
          body:
            "`left` is the candidate minimum and `right` the candidate maximum. Start with the widest window, `left = 0` and `right = 3`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [3, 5, 6, 7],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "3 + 7 = 10 > 9 → right--",
          body:
            "Compute the two ends: `3 + 7 = 10`, which is bigger than 9. With 7 as the maximum nothing can work - even the smallest minimum 3 already overshoots.\n\nSo discard 7: `right` becomes 2.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [3, 5, 6, 7],
              states: { 0: "active", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "3 + 7", tone: "muted" }],
            },
            { kind: "calc", left: "3", op: "+", right: "7", result: "10", verdict: "too-big", verdictText: "10 > 9 → move right inward" },
          ],
        },
        {
          title: "3 + 6 = 9 ≤ 9 → count 4",
          body:
            "Now `3 + 6 = 9 ≤ 9` fits. With `left = 0` and `right = 2`, every subsequence that includes 3 and any subset of {5, 6} is valid: `2^(2 - 0) = 4` of them.\n\nAdd 4 to `total`, then advance `left` to 1 - all subsequences with minimum 3 are counted.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [3, 5, 6, 7],
              states: { 0: "found", 1: "compare", 2: "compare", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "3", op: "+", right: "6", result: "9", verdict: "match", verdictText: "9 ≤ 9 → count" },
            { kind: "calc", label: "add 2^(right − left)", left: "2", op: "^", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "new" }] },
          ],
        },
        {
          title: "5 + 6 = 11 > 9 → right--",
          body:
            "`left = 1`, `right = 2`: `5 + 6 = 11 > 9`. The maximum 6 is too big for the minimum 5, so `right` drops to 1.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [3, 5, 6, 7],
              states: { 0: "out", 1: "active", 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "5 + 6", tone: "muted" }],
            },
            { kind: "calc", left: "5", op: "+", right: "6", result: "11", verdict: "too-big", verdictText: "11 > 9 → move right inward" },
          ],
        },
        {
          title: "5 + 5 = 10 > 9 → right--",
          body:
            "With `left = right = 1` the window is the single element 5: `5 + 5 = 10 > 9`. Even a singleton does not fit, so `right` drops to 0.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [3, 5, 6, 7],
              states: { 0: "out", 1: "active", 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: "+", right: "5", result: "10", verdict: "too-big", verdictText: "10 > 9 → move right inward" },
          ],
        },
        {
          title: "left 1 > right 0 → stop",
          body:
            "The pointers crossed, so every index has been either counted or discarded. The loop ends.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [3, 5, 6, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Each pointer moves at most `n` times, so the scan is `O(n)` after the sort: `O(n log n)` overall - optimal, since sorting is the bottleneck.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
  ],
};
