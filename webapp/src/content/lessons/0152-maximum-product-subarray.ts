import type { Lesson } from "../../lib/types";

export const maximumProductSubarray: Lesson = {
  question: 152,
  statement:
    "Given an integer array `nums`, find a contiguous subarray with the largest product and return that product. The subarray must be non-empty and keep the original order - one negative number can turn the smallest product into the largest.",
  example: {
    input: "nums = [2, 3, -2, 4]",
    output: "6",
    explanation: "The subarray [2, 3] has product 2 · 3 = 6, larger than any other contiguous subarray.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "all-subarrays",
      name: "All subarrays",
      tagline: "For every start, extend the end and keep the running product - no cleverness at all.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = nums[0]",
        "for i in range(n):",
        "    product = 1",
        "    for j in range(i, n):",
        "        product *= nums[j]",
        "        best = max(best, product)",
        "return best",
      ],
      code: `def max_product(nums):
    best = nums[0]
    for i in range(len(nums)):
        product = 1
        for j in range(i, len(nums)):
            product *= nums[j]
            best = max(best, product)
    return best`,
      steps: [
        {
          title: "Reset for each start",
          body:
            "A subarray is a start `i` and an end `j ≥ i`. For a fixed start, extending the end multiplies just one new element into the running `product` - no need to recompute the window from scratch.\n\nSet `i = 0`: `product` resets to 1 and `best` already holds `nums[0] = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "product", value: "1" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "j = 0: 1 × 2 = 2",
          body:
            "The first extension multiplies the empty product 1 by `nums[0] = 2`.\n\nThen `best = max(2, 2) = 2` - nothing changes, but the window `[0..0]` is now a real candidate.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "2" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "j = 1: 2 × 3 = 6 → new best",
          body:
            "Extend to `[0..1]`: `product = 2 × 3 = 6`.\n\nSince `6 > 2`, `best` becomes 6 - and this is already the best subarray of the whole example.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6", verdict: "match", verdictText: "new best 6" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "6", state: "found" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "j = 2: 6 × (−2) = −12",
          body:
            "The negative element flips the sign: `6 × (−2) = −12`.\n\n`max(6, −12) = 6`, so `best` keeps the old winner. The running product is negative now - a later negative could flip it back up.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "6",
              op: "×",
              right: "(−2)",
              result: "−12",
              verdict: "too-small",
              verdictText: "−12 < best 6",
            },
            {
              kind: "vars",
              items: [
                { name: "product", value: "−12" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "j = 3: (−12) × 4 = −48",
          body:
            "Last extension of `i = 0`: `(−12) × 4 = −48`. The product of the whole array is negative, so it cannot beat 6.\n\n`i = 0` is done - all 4 subarrays starting at index 0 have been checked.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              left: "(−12)",
              op: "×",
              right: "4",
              result: "−48",
              verdict: "too-small",
              verdictText: "−48 < best 6",
            },
            {
              kind: "vars",
              items: [
                { name: "product", value: "−48" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "i = 1: products 3, −6, −24",
          body:
            "Restart at index 1 with `product = 1`. Extending gives 3, then `3 × (−2) = −6`, then `(−6) × 4 = −24`.\n\nNone of them reaches 6, so `best` stays 6.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
              caption: "running products from i = 1: 3 → −6 → −24",
            },
            { kind: "calc", left: "(−6)", op: "×", right: "4", result: "−24", verdictText: "−24 < best 6" },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "i = 2 and i = 3: nothing beats 6",
          body:
            "From `i = 2`: `−2`, then `(−2) × 4 = −8`. From `i = 3`: just `4`.\n\nAll 4 + 3 + 2 + 1 = 10 subarrays have been considered - the winner is `[2, 3]` with product 6.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited" },
              caption: "i = 2 → −2, −8 · i = 3 → 4",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "6", state: "found" },
                { name: "best from i = 2", value: "−2" },
                { name: "best from i = 3", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "`best` never rose above 6, so return it. The brute force checked every subarray - correct, but there are n(n+1)/2 of them, which is O(n²).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
              window: { from: 0, to: 1 },
            },
            { kind: "answer", label: "return", value: "6", sub: "[2, 3] · O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "prefix-suffix",
      name: "Prefix & suffix scans",
      tagline: "Inside a zero-free stretch the best subarray can always be stretched to an end - so scan from both sides.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = nums[0]",
        "prefix = 1",
        "for x in nums:",
        "    prefix = x if prefix == 0 else prefix * x",
        "    best = max(best, prefix)",
        "suffix = 1",
        "for x in reversed(nums):",
        "    suffix = x if suffix == 0 else suffix * x",
        "    best = max(best, suffix)",
        "return best",
      ],
      code: `def max_product(nums):
    best = nums[0]
    prefix = 1
    for x in nums:
        prefix = x if prefix == 0 else prefix * x
        best = max(best, prefix)
    suffix = 1
    for x in reversed(nums):
        suffix = x if suffix == 0 else suffix * x
        best = max(best, suffix)
    return best`,
      steps: [
        {
          title: "Why the ends are enough",
          body:
            "Take the best subarray inside a stretch with no zeros. Extending it left multiplies by some integer `L`, extending right multiplies by `R`. If `L·R > 0` the whole stretch is at least as large; if `L·R < 0` one of them is positive, so extending to that side is at least as large.\n\nSo the answer is always some prefix or some suffix of a zero-free stretch - two simple scans cover them all.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              pointers: [
                { name: "prefix →", index: 0 },
                { name: "← suffix", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "1" },
                { name: "suffix", value: "1" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Left scan: 2, then 2 × 3 = 6",
          body:
            "`prefix` accumulates from the left: `1 × 2 = 2`, then `2 × 3 = 6`. After each product `best = max(best, prefix)` updates the record - it is now 6.\n\nThe `x if prefix == 0 else ...` guard only matters when a zero appears: a zero restarts the running product at the next element.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "prefix", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6", verdict: "match", verdictText: "new best 6" },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "6", state: "found" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Left scan: 6 × (−2) = −12, then × 4",
          body:
            "The negative flips the product: `6 × (−2) = −12`, then `(−12) × 4 = −48`. Neither beats 6, so the left pass ends with `best = 6`.\n\nThe whole-array product is negative - in general the winning subarray can sit in the middle, which is exactly what the right pass catches.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "prefix", index: 3 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              left: "6",
              op: "×",
              right: "(−2)",
              result: "−12",
              verdict: "too-small",
              verdictText: "−12 < best 6",
            },
            {
              kind: "calc",
              left: "(−12)",
              op: "×",
              right: "4",
              result: "−48",
              verdict: "too-small",
              verdictText: "−48 < best 6",
            },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "Right scan: 4, then 4 × (−2) = −8",
          body:
            "Now accumulate from the right: `suffix` starts at 1, becomes 4, then `4 × (−2) = −8`.\n\n`max(6, 4) = 6` and `max(6, −8) = 6` - the record holds.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 3: "visited", 2: "active" },
              pointers: [{ name: "suffix", index: 2, tone: "mint" }],
              window: { from: 2, to: 3 },
            },
            {
              kind: "calc",
              left: "4",
              op: "×",
              right: "(−2)",
              result: "−8",
              verdict: "too-small",
              verdictText: "−8 < best 6",
            },
            {
              kind: "vars",
              items: [
                { name: "suffix", value: "−8" },
                { name: "best", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Right scan: (−8) × 3 = −24, then × 2",
          body:
            "Continue: `(−8) × 3 = −24`, then `(−24) × 2 = −48`. The right pass never gets positive again, so `best` stays 6.\n\nTogether the two scans looked at every prefix and every suffix of the zero-free stretch, and the argument above says the maximum is among them.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 3: "visited", 2: "visited", 1: "visited", 0: "active" },
              pointers: [{ name: "suffix", index: 0, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "(−8)", op: "×", right: "3", result: "−24" },
            { kind: "calc", left: "(−24)", op: "×", right: "2", result: "−48" },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "Return 6",
          body: "Two linear scans, O(1) extra space: `best = 6`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
              window: { from: 0, to: 1 },
            },
            { kind: "answer", label: "return", value: "6", sub: "[2, 3] · O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "track-max-min",
      name: "Track max and min",
      tagline: "The best product ending here is a fresh start, the old max times x, or the old min times x.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = cur_max = cur_min = nums[0]",
        "for x in nums[1:]:",
        "    candidates = (x, cur_max * x, cur_min * x)",
        "    cur_max = max(candidates)",
        "    cur_min = min(candidates)",
        "    best = max(best, cur_max)",
        "return best",
      ],
      code: `def max_product(nums):
    best = nums[0]
    cur_max = cur_min = nums[0]
    for x in nums[1:]:
        candidates = (x, cur_max * x, cur_min * x)
        cur_max = max(candidates)
        cur_min = min(candidates)
        best = max(best, cur_max)
    return best`,
      steps: [
        {
          title: "Seed with the first element",
          body:
            "`cur_max` and `cur_min` describe the best and worst product of a subarray **ending at the current index** - at index 0 there is only `[2]`, so both are 2. `best` remembers the largest anywhere.\n\nKeeping the minimum feels odd, but a negative times the minimum becomes the maximum.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "2" },
                { name: "cur_min", value: "2" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "x = 3: extend both extremes",
          body:
            "Every subarray ending at index 1 either starts fresh at 3, or extends one ending at index 0: `cur_max × x = 2 × 3 = 6` and `cur_min × x = 2 × 3 = 6`.\n\nCompute all three candidates first: 3, 6, 6.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "cur_max × x", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", label: "cur_min × x", left: "2", op: "×", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "x", value: "3" }] },
          ],
        },
        {
          title: "Take the largest and the smallest",
          body:
            "`cur_max = max(3, 6, 6) = 6` and `cur_min = min(3, 6, 6) = 3` - the minimum is the fresh start 3, not a product.\n\n`best = max(2, 6) = 6`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "6", state: "found" },
                { name: "cur_min", value: "3" },
                { name: "best", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = −2: the sign flips",
          body:
            "Now extend with −2: `6 × (−2) = −12` from the max, `3 × (−2) = −6` from the min.\n\nThe largest product just became the *smallest* candidate - multiplying by a negative swaps the roles of max and min, which is exactly why both must be tracked.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "cur_max × x", left: "6", op: "×", right: "(−2)", result: "−12" },
            { kind: "calc", label: "cur_min × x", left: "3", op: "×", right: "(−2)", result: "−6" },
            { kind: "vars", items: [{ name: "x", value: "−2" }] },
          ],
        },
        {
          title: "Fresh start wins: cur_max = −2",
          body:
            "Candidates: −2 (fresh start), −12, −6. So `cur_max = −2` and `cur_min = −12`.\n\n`best = max(6, −2) = 6` - unchanged, because every product ending at index 2 is negative.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "−2", state: "active" },
                { name: "cur_min", value: "−12", state: "active" },
                { name: "best = max(6, −2)", value: "6" },
              ],
            },
          ],
        },
        {
          title: "x = 4: extend again",
          body:
            "`cur_max × x = −2 × 4 = −8` and `cur_min × x = −12 × 4 = −48`.\n\nThe three candidates will be 4, −8 and −48.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", label: "cur_max × x", left: "−2", op: "×", right: "4", result: "−8" },
            { kind: "calc", label: "cur_min × x", left: "−12", op: "×", right: "4", result: "−48" },
            { kind: "vars", items: [{ name: "x", value: "4" }] },
          ],
        },
        {
          title: "Best stays 6",
          body:
            "`cur_max = max(4, −8, −48) = 4` and `cur_min = −48`. Then `best = max(6, 4) = 6`.\n\nThe array is exhausted - the winner was found at indices 0..1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "found", 1: "found", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "cur_max", value: "4" },
                { name: "cur_min", value: "−48" },
                { name: "best = max(6, 4)", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body: "One pass, O(1) variables: return `best = 6`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, -2, 4],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
              window: { from: 0, to: 1 },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
