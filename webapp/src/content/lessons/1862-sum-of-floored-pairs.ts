import type { Lesson } from "../../lib/types";

export const sumOfFlooredPairs: Lesson = {
  question: 1862,
  statement:
    "Given an integer array `nums`, return the sum of `floor(nums[i] / nums[j])` over all pairs of indices `0 <= i, j < nums.length`, modulo `10^9 + 7`.",
  example: {
    input: "nums = [2, 5, 9]",
    output: "10",
    explanation:
      "The nine quotients are 1, 0, 0, 2, 1, 0, 4, 1, 1 - they add up to 10.",
  },
  tags: ["Array", "Math", "Prefix Sum", "Binary Search"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Divide every number by every number and add all nine results.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "total = 0",
        "for x in nums:",
        "    for d in nums:",
        "        total += x // d",
        "return total % (10**9 + 7)",
      ],
      code: `def sum_of_floored_pairs(nums):
    total = 0
    for x in nums:
        for d in nums:
            total += x // d
    return total % (10**9 + 7)`,
      steps: [
        {
          title: "Every ordered pair counts",
          body:
            "For each numerator `x` and each denominator `d` - both taken from `nums`, and the same index may appear on both sides - we add `x // d`. With 3 numbers that is 3 × 3 = 9 divisions.\n\nThe grid will hold every quotient: rows are `x`, columns are `d`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [2, 5, 9] },
            {
              kind: "matrix",
              label: "x // d · rows = x, columns = d",
              rows: [
                ["?", "?", "?"],
                ["?", "?", "?"],
                ["?", "?", "?"],
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "x = 2: three divisions",
          body:
            "`2 // 2 = 1`, `2 // 5 = 0`, `2 // 9 = 0`. Only 2 fits inside 2, and bigger denominators give 0.\n\nFill the first row with those three quotients.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "x // d",
              rows: [
                ["1", "0", "0"],
                ["?", "?", "?"],
                ["?", "?", "?"],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "calc", label: "largest quotient", left: "2", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "Add the row: total = 1",
          body:
            "The row sums to `1 + 0 + 0 = 1`, and `total` was 0, so it becomes 1.\n\nEvery later row is handled exactly the same way.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "x // d",
              rows: [
                ["1", "0", "0"],
                ["?", "?", "?"],
                ["?", "?", "?"],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row sum", value: "1 + 0 + 0 = 1" },
                { name: "total", value: "0 + 1 = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 5: three divisions",
          body:
            "`5 // 2 = 2` (two 2s fit), `5 // 5 = 1`, `5 // 9 = 0`.\n\nThe second row is now complete.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "x // d",
              rows: [
                ["1", "0", "0"],
                ["2", "1", "0"],
                ["?", "?", "?"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
              },
            },
            { kind: "calc", label: "largest quotient", left: "5", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Add the row: total = 4",
          body:
            "`2 + 1 + 0 = 3` for this row, and `1 + 3 = 4` overall.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "x // d",
              rows: [
                ["1", "0", "0"],
                ["2", "1", "0"],
                ["?", "?", "?"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "row sum", value: "2 + 1 + 0 = 3" },
                { name: "total", value: "1 + 3 = 4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 9: three divisions",
          body:
            "`9 // 2 = 4`, `9 // 5 = 1`, `9 // 9 = 1`.\n\nThis row alone adds 6 to the total - big numerators paired with small denominators dominate the sum.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "x // d",
              rows: [
                ["1", "0", "0"],
                ["2", "1", "0"],
                ["4", "1", "1"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            { kind: "calc", label: "largest quotient", left: "9", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "Add the row: total = 10",
          body:
            "`4 + 1 + 1 = 6`, and `4 + 6 = 10`. Every one of the nine pairs has been added exactly once.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "x // d",
              rows: [
                ["1", "0", "0"],
                ["2", "1", "0"],
                ["4", "1", "1"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
              },
            },
            { kind: "vars", items: [{ name: "total", value: "4 + 6 = 10", state: "new" }] },
          ],
        },
        {
          title: "Take the result modulo 10^9 + 7",
          body:
            "10 is already smaller than the modulus, so it is returned unchanged. The loop was simple but did n² divisions - for n = 100,000 that is 10 billion.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "answer", label: "return", value: "10", sub: "9 pairs · O(n²) time" },
          ],
        },
      ],
    },
    {
      id: "sort-buckets",
      name: "Sort + bucket search",
      tagline: "For a denominator d, quotient k covers the whole value range [k·d, (k+1)·d) - count it with binary search.",
      time: "O(M log M · log n)",
      space: "O(1) extra after sorting",
      pseudocode: [
        "sort nums",
        "total = 0",
        "i = 0",
        "while i < n:",
        "    d, freq = nums[i], count of d",
        "    for k = 1 while k*d <= max:",
        "        lo = first index with nums[idx] >= k*d",
        "        hi = first index with nums[idx] >= (k+1)*d",
        "        total += k * (hi - lo) * freq",
        "    i += freq",
        "return total % MOD",
      ],
      code: `from bisect import bisect_left

def sum_of_floored_pairs(nums):
    MOD = 10**9 + 7
    nums.sort()
    total = 0
    i = 0
    while i < len(nums):
        d, j = nums[i], i
        while j < len(nums) and nums[j] == d:
            j += 1
        for k in range(1, nums[-1] // d + 1):
            lo = bisect_left(nums, k * d)
            hi = bisect_left(nums, (k + 1) * d)
            total += k * (hi - lo) * (j - i)
        i = j
    return total % MOD`,
      steps: [
        {
          title: "Sort, then group equal denominators",
          body:
            "After sorting, equal denominators sit next to each other. For `d = 2` the group is just index 0, so `freq = 1`.\n\nEach distinct denominator will be handled once, no matter how many pairs it participates in.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [2, 5, 9],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "freq", value: "1" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "d = 2, k = 1",
          body:
            "Every numerator x with `2 ≤ x < 4` gives `x // 2 = 1`. Binary search finds the range: `lo` is the first value ≥ 2, `hi` the first value ≥ 4.\n\n`lo = 0`, `hi = 1` → 1 value → contributes `1 × 1 × 1 = 1`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [2, 5, 9],
              window: { from: 0, to: 0 },
              states: { 0: "found", 1: "muted", 2: "muted" },
              caption: "values in [2, 3]",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "1" },
                { name: "count", value: "1" },
                { name: "gain", value: "k × count × freq = 1", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "k = 2: range [4, 5]",
          body:
            "`4 ≤ x < 6` gives quotient 2. The range [4, 5] contains only the value 5 at index 1.\n\n`lo = 1`, `hi = 2` → 1 value → contributes `2 × 1 × 1 = 2`, total 3.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [2, 5, 9],
              window: { from: 1, to: 1 },
              states: { 0: "muted", 1: "found", 2: "muted" },
              caption: "values in [4, 5]",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "2" },
                { name: "count", value: "1" },
                { name: "gain", value: "k × count × freq = 2", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "k = 3: empty range",
          body:
            "No value lies between 6 and 7, so `lo` and `hi` are both 2 and the count is 0.\n\nThe loop still runs, but adds nothing - an empty bucket is harmless.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [2, 5, 9],
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 2, tone: "mint" },
              ],
              states: { 0: "muted", 1: "muted", 2: "muted" },
              caption: "no values in [6, 7]",
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "gain", value: "3 × 0 × 1 = 0", state: "muted" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "k = 4: range [8, 9]",
          body:
            "`8 ≤ x < 10` contains the value 9 at index 2: `lo = 2`, `hi = 3`.\n\nContribution `4 × 1 × 1 = 4`, total 7. The next k would need x ≥ 10, which does not exist, so d = 2 is done.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [2, 5, 9],
              window: { from: 2, to: 2 },
              states: { 0: "muted", 1: "muted", 2: "found" },
              caption: "values in [8, 9]",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "3" },
                { name: "count", value: "1" },
                { name: "gain", value: "k × count × freq = 4", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "3", op: "+", right: "4", result: "7" },
          ],
        },
        {
          title: "d = 5: one bucket [5, 9]",
          body:
            "Move to the next denominator: `d = 5`. Its first bucket `[5, 9]` contains both 5 and 9, so `count = 2` and the gain is `1 × 2 × 1 = 2`.\n\nThe next bucket starts at 10 - past the maximum - so the loop stops.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [2, 5, 9],
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 2 },
              states: { 0: "muted", 1: "found", 2: "found" },
              caption: "values in [5, 9]",
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "5" },
                { name: "count", value: "2" },
                { name: "gain", value: "1 × 2 × 1 = 2", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "7", op: "+", right: "2", result: "9" },
          ],
        },
        {
          title: "d = 9: one bucket [9, 17]",
          body:
            "The last denominator is 9. Only 9 itself is in `[9, 17]`, so the gain is `1 × 1 × 1 = 1`.\n\nTotal: `9 + 1 = 10`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [2, 5, 9],
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 2 },
              states: { 0: "muted", 1: "muted", 2: "found" },
              caption: "values in [9, 17]",
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "9" },
                { name: "count", value: "1" },
                { name: "gain", value: "1 × 1 × 1 = 1", state: "new" },
              ],
            },
            { kind: "calc", label: "total", left: "9", op: "+", right: "1", result: "10" },
          ],
        },
        {
          title: "All denominators done",
          body:
            "Each bucket was counted with two binary searches instead of scanning every pair, so the work follows the harmonic sum `M/1 + M/2 + ... + M/M = O(M log M)` buckets.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "10", sub: "O(M log M · log n) · M = max(nums)" },
          ],
        },
      ],
    },
    {
      id: "frequency-sieve",
      name: "Frequency + sieve + prefix sums",
      tagline: "Count values, mark their multiples, and one prefix sum answers every floor division.",
      time: "O(n + M log M)",
      space: "O(M)",
      pseudocode: [
        "freq = count of every value",
        "divisor_sum = [0] * (max + 1)",
        "for d in 1..max:",
        "    if freq[d] > 0:",
        "        for j in multiples of d:",
        "            divisor_sum[j] += freq[d]",
        "running = 0, prefix = []",
        "for j in 0..max:",
        "    running += divisor_sum[j]",
        "    prefix.append(running)",
        "return sum(prefix[x] for x in nums) % MOD",
      ],
      code: `def sum_of_floored_pairs(nums):
    MOD = 10**9 + 7
    m = max(nums)
    freq = [0] * (m + 1)
    for x in nums:
        freq[x] += 1

    divisor_sum = [0] * (m + 1)
    for d in range(1, m + 1):
        if freq[d]:
            for j in range(d, m + 1, d):
                divisor_sum[j] += freq[d]

    prefix = []
    running = 0
    for j in range(m + 1):
        running += divisor_sum[j]
        prefix.append(running)

    return sum(prefix[x] for x in nums) % MOD`,
      steps: [
        {
          title: "Count how often each value appears",
          body:
            "The array only matters through how many times each value occurs. With `nums = [2, 5, 9]`, indices 2, 5 and 9 each hold a 1.\n\nThe largest value is 9, so every array below has 10 slots (0 through 9).",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [0, 0, 1, 0, 0, 1, 0, 0, 0, 1],
              states: { 2: "found", 5: "found", 9: "found" },
              caption: "freq[2] = freq[5] = freq[9] = 1",
            },
            { kind: "vars", items: [{ name: "m = max(nums)", value: "9" }] },
          ],
        },
        {
          title: "d = 2: mark its multiples",
          body:
            "For each denominator d, add `freq[d]` at every multiple of d. Here `freq[2] = 1`, so indices 2, 4, 6 and 8 each get +1.\n\nThat single sweep records \"2 divides this index\" everywhere it is true.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "divisor_sum",
              values: [0, 0, 1, 0, 1, 0, 1, 0, 1, 0],
              states: { 2: "active", 4: "active", 6: "active", 8: "active" },
              caption: "j = 2, 4, 6, 8 · multiples of d = 2",
            },
            { kind: "vars", items: [{ name: "d", value: "2" }, { name: "freq[2]", value: "1" }] },
          ],
        },
        {
          title: "d = 5: divisor_sum[5] += 1",
          body:
            "`freq[5] = 1`, and the only multiple of 5 up to 9 is 5 itself.\n\nOne more index gets marked.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "divisor_sum",
              values: [0, 0, 1, 0, 1, 1, 1, 0, 1, 0],
              states: { 2: "muted", 4: "muted", 6: "muted", 8: "muted", 5: "active" },
              caption: "j = 5 · multiple of d = 5",
            },
            { kind: "vars", items: [{ name: "d", value: "5" }, { name: "freq[5]", value: "1" }] },
          ],
        },
        {
          title: "d = 9: divisor_sum[9] += 1",
          body:
            "The last non-zero frequency is at 9, and 9 is its own only multiple.\n\nAll other d have `freq[d] = 0`, so the `if` skips them and the sieve is finished.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "divisor_sum",
              values: [0, 0, 1, 0, 1, 1, 1, 0, 1, 1],
              states: { 2: "muted", 4: "muted", 5: "muted", 6: "muted", 8: "muted", 9: "active" },
              caption: "final divisor_sum",
            },
            { kind: "vars", items: [{ name: "d", value: "9" }, { name: "freq[9]", value: "1" }] },
          ],
        },
        {
          title: "Turn it into prefix sums",
          body:
            "Replace each entry by the running total up to it: `prefix[x] = divisor_sum[0] + ... + divisor_sum[x]`.\n\nBecause a multiple was marked once per dividing value, `prefix[x]` ends up equal to `sum(freq[d] * (x // d))` over all d.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 1, 1, 2, 3, 4, 4, 5, 6],
              states: { 5: "active" },
              caption: "running total of divisor_sum",
            },
            { kind: "vars", items: [{ name: "running at j = 5", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Check x = 5: three floor divisions",
          body:
            "`prefix[5] = 3` should match the direct computation: `5 // 2 = 2`, `5 // 5 = 1`, `5 // 9 = 0`.\n\n`2 + 1 + 0 = 3` - exactly the value stored at index 5.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 1, 1, 2, 3, 4, 4, 5, 6],
              pointers: [{ name: "x", index: 5 }],
              states: { 2: "muted", 5: "found", 9: "muted" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "0", result: "3", verdict: "match", verdictText: "prefix[5] = 3" },
          ],
        },
        {
          title: "Sum prefix[x] over nums",
          body:
            "`prefix[2] = 1`, `prefix[5] = 3`, `prefix[9] = 6`.\n\nAdding those three totals gives `1 + 3 + 6 = 10` - every pair of the original array, counted by denominator.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 9],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "prefix[2] + prefix[5] + prefix[9]",
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", left: "4", op: "+", right: "6", result: "10" },
          ],
        },
        {
          title: "Answer after the modulo",
          body:
            "10 is below `10^9 + 7`, so it is returned as is. The whole computation was a sieve over multiples plus one prefix pass - never a pair-by-pair loop.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "answer", label: "return", value: "10", sub: "O(n + M log M) · M = max(nums)" },
          ],
        },
      ],
    },
  ],
};
