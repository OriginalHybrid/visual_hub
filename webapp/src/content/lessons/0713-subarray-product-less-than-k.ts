import type { Lesson } from "../../lib/types";

export const subarrayProductLessThanK: Lesson = {
  question: 713,
  statement:
    "Given an array of positive integers `nums` and an integer `k`, return the number of contiguous subarrays whose product is strictly less than `k`.",
  example: {
    input: "nums = [10, 5, 2, 6], k = 100",
    output: "8",
    explanation:
      "The eight valid subarrays are [10], [5], [2], [6], [10,5], [5,2], [2,6] and [5,2,6] - their products 10, 5, 2, 6, 50, 10, 12, 60 are all below 100. Extending [10,5,2] reaches exactly 100, which is not allowed.",
  },
  tags: ["Array", "Sliding Window", "Binary Search"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Enumerate every subarray, keep a running product and count while it stays below k.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in range(n):",
        "    product = 1",
        "    for j in range(i, n):",
        "        product *= nums[j]",
        "        if product < k:",
        "            count += 1",
        "        else:",
        "            break    # positive numbers: the product only grows",
        "return count",
      ],
      code: `def num_subarray_product_less_than_k(nums, k):
    count = 0
    for i in range(len(nums)):
        product = 1
        for j in range(i, len(nums)):
            product *= nums[j]
            if product < k:
                count += 1
            else:
                break
    return count`,
      steps: [
        {
          title: "Fix a start, extend the end",
          body:
            "Every subarray is fixed by two ends `i <= j`. For each start `i` we reset `product = 1` and let `j` walk right, multiplying one number at a time.\n\nAll numbers are positive, so the product only grows as `j` advances - once it reaches `k` there is no point in extending further.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "100" },
                { name: "product", value: "1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: 1 × 10 = 10",
          body:
            "The first extension multiplies the running product by `nums[0] = 10`: `1 × 10 = 10`.\n\nNothing is compared yet - we only compute the new product.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "1", op: "×", right: "10", result: "10" },
          ],
        },
        {
          title: "10 < 100 → count it",
          body:
            "`10` is strictly less than `k = 100`, so the subarray `[10]` is valid and `count` becomes 1.\n\nThen `j` moves to the next cell.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "10",
              result: "10",
              verdict: "match",
              verdictText: "10 < 100 → count it",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "j = 1: 10 × 5 = 50",
          body:
            "Extend the same start: multiply by `nums[1] = 5` - `10 × 5 = 50` - before deciding anything.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "10", op: "×", right: "5", result: "50" },
            { kind: "vars", items: [{ name: "product", value: "50" }] },
          ],
        },
        {
          title: "50 < 100 → count = 2",
          body:
            "`50` is still below `k`, so `[10, 5]` counts too: `count = 2`. The two counted subarrays are `[10]` and `[10, 5]`.\n\nIf this product had failed the test, we would break instead of counting.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "10",
              op: "×",
              right: "5",
              result: "50",
              verdict: "match",
              verdictText: "50 < 100 → count it",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "j = 2: 50 × 2 = 100",
          body:
            "Next cell: `50 × 2 = 100`. Compute first - the comparison is the next step.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "50", op: "×", right: "2", result: "100" },
            { kind: "vars", items: [{ name: "product", value: "100" }] },
          ],
        },
        {
          title: "100 is not < 100 → break",
          body:
            "`100` is not strictly less than `k`, so `[10, 5, 2]` does not count - and no longer subarray can help, because the product only grows.\n\nBreak, move `i` to 1 and reset `product = 1`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 1 },
            },
            {
              kind: "calc",
              left: "50",
              op: "×",
              right: "2",
              result: "100",
              verdict: "too-big",
              verdictText: "100 ≥ k → stop this start",
            },
            {
              kind: "vars",
              items: [
                { name: "product", value: "1", state: "new" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 5 → 10 → 60",
          body:
            "From `i = 1` the sweep gives `1 × 5 = 5`, `5 × 2 = 10`, `10 × 6 = 60` - three products, all below 100, so `count` grows by 3 to 5.\n\nThe remaining starts add 2 (`[2]`, `[2, 6]`) and 1 (`[6]`).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "out", 1: "active", 2: "visited", 3: "visited" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "1", op: "×", right: "5", result: "5" },
            { kind: "calc", left: "5", op: "×", right: "2", result: "10" },
            { kind: "calc", left: "10", op: "×", right: "6", result: "60" },
            { kind: "vars", items: [{ name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return count = 8",
          body:
            "Per start we counted `2 + 3 + 2 + 1 = 8` valid subarrays. Correct - but the worst case does roughly n²/2 multiplications.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "8", sub: "2 + 3 + 2 + 1 counted per start" },
          ],
        },
      ],
    },
    {
      id: "prefix-binary-search",
      name: "Prefix products + binary search",
      tagline: "Products become quotients of prefix products, and each quotient test can be binary searched.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if k <= 1: return 0",
        "prefix = [1]",
        "for num in nums:",
        "    prefix.append(prefix[-1] * num)",
        "count = 0",
        "for r in range(n):",
        "    lo, hi = 0, r + 1",
        "    while lo < hi:",
        "        mid = (lo + hi) // 2",
        "        if prefix[r + 1] // prefix[mid] < k: hi = mid",
        "        else: lo = mid + 1",
        "    count += r + 1 - lo",
        "return count",
      ],
      code: `def num_subarray_product_less_than_k(nums, k):
    if k <= 1:
        return 0
    prefix = [1]
    for num in nums:
        prefix.append(prefix[-1] * num)
    count = 0
    for r in range(len(nums)):
        lo, hi = 0, r + 1
        while lo < hi:
            mid = (lo + hi) // 2
            if prefix[r + 1] // prefix[mid] < k: hi = mid
            else: lo = mid + 1
        count += r + 1 - lo
    return count`,
      steps: [
        {
          title: "Prefix products: multiply as you go",
          body:
            "Let `prefix[t]` be the product of the first `t` numbers: `prefix[0] = 1` and `prefix[t] = prefix[t-1] × nums[t-1]`.\n\nEach new entry costs one multiplication - here `prefix = [1, 10, 50, 100, 600]`. (When `k <= 1` we return 0 at once: every product is at least 1, so none can be below k.)",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
            },
            {
              kind: "array",
              label: "prefix",
              values: [1, 10, 50, 100, 600],
              indexLabels: [0, 1, 2, 3, 4],
              caption: "prefix[t] = product of the first t numbers",
            },
            {
              kind: "calc",
              label: "prefix[3] = prefix[2] × nums[2]",
              left: "50",
              op: "×",
              right: "2",
              result: "100",
            },
          ],
        },
        {
          title: "A window product is a ratio",
          body:
            "The product of `nums[l..r]` is `prefix[r+1] ÷ prefix[l]` - the part before the window divides out.\n\nFor the window `nums[1..3] = [5, 2, 6]` that is `600 ÷ 10 = 60`. For a fixed `r` the test `product < k` is monotone in `l`: the later the start, the smaller the product - so we can binary search for the first valid start.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 10, 50, 100, 600],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active", 4: "active" },
              connectors: [{ from: 1, to: 4, label: "prefix[4] ÷ prefix[1]", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "product of nums[1..3]",
              left: "600",
              op: "÷",
              right: "10",
              result: "60",
            },
          ],
        },
        {
          title: "r = 0: 10 ÷ 1 = 10 → start 0",
          body:
            "For each right end we search the smallest start `l` with `prefix[r+1] ÷ prefix[l] < k`. With `r = 0`: `lo = 0, hi = 1`, so `mid = 0`.\n\n`10 ÷ 1 = 10 < 100` → `hi = 0`, try an earlier start. The loop ends at `lo = 0` and `count += 1 - 0 = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 10, 50, 100, 600],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "compare", 1: "active" },
            },
            {
              kind: "calc",
              left: "10",
              op: "÷",
              right: "1",
              result: "10",
              verdict: "match",
              verdictText: "10 < 100 → hi = mid",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "0", state: "new" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "r = 1: two divisions, start 0",
          body:
            "`lo = 0, hi = 2`. First `mid = 1`: `50 ÷ 10 = 5 < 100` → `hi = 1`. Then `mid = 0`: `50 ÷ 1 = 50 < 100` → `hi = 0`.\n\nSo `lo = 0` and `count += 2 - 0 = 2`, now 3.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 10, 50, 100, 600],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "compare", 1: "compare", 2: "active" },
            },
            { kind: "calc", left: "50", op: "÷", right: "10", result: "5", verdict: "match", verdictText: "5 < 100 → hi = 1" },
            { kind: "calc", left: "50", op: "÷", right: "1", result: "50", verdict: "match", verdictText: "50 < 100 → hi = 0" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "r = 2: mid = 1 → 100 ÷ 10 = 10",
          body:
            "`lo = 0, hi = 3`, so `mid = 1`. The window `nums[1..2]` has product `100 ÷ 10 = 10`, below 100 → `hi = 1`.\n\nA start of 1 or later may work - but start 0 is still on the table.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 10, 50, 100, 600],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "compare", 3: "active" },
            },
            {
              kind: "calc",
              left: "100",
              op: "÷",
              right: "10",
              result: "10",
              verdict: "match",
              verdictText: "10 < 100 → hi = 1",
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "3" }, { name: "mid", value: "1" }] },
          ],
        },
        {
          title: "r = 2: 100 ÷ 1 = 100 → start 1",
          body:
            "Now `mid = 0`: the window `nums[0..2]` has product `100 ÷ 1 = 100`, which is **not** below 100 → `lo = mid + 1 = 1`.\n\nThe search ends. `count += 3 - 1 = 2`, counting `[2]` and `[5, 2]`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 10, 50, 100, 600],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "compare", 3: "active" },
            },
            {
              kind: "calc",
              left: "100",
              op: "÷",
              right: "1",
              result: "100",
              verdict: "too-big",
              verdictText: "100 ≥ 100 → lo = mid + 1",
            },
            { kind: "vars", items: [{ name: "lo", value: "1", state: "new" }, { name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "r = 3: 600 ÷ 50 = 12 → hi = 2",
          body:
            "`lo = 0, hi = 4`, `mid = 2`. The window `nums[2..3] = [2, 6]` has product `600 ÷ 50 = 12 < 100` → `hi = 2`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 10, 50, 100, 600],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "compare", 4: "active" },
            },
            { kind: "calc", left: "600", op: "÷", right: "50", result: "12", verdict: "match", verdictText: "12 < 100 → hi = 2" },
          ],
        },
        {
          title: "r = 3: 600 ÷ 10 = 60 → hi = 1",
          body:
            "`mid = 1` now. The window `nums[1..3] = [5, 2, 6]` has product `600 ÷ 10 = 60 < 100` → `hi = 1` again.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 10, 50, 100, 600],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "compare", 4: "active", 2: "muted" },
            },
            { kind: "calc", left: "600", op: "÷", right: "10", result: "60", verdict: "match", verdictText: "60 < 100 → hi = 1" },
          ],
        },
        {
          title: "r = 3: 600 ÷ 1 = 600 → lo = 1",
          body:
            "`mid = 0`: `600 ÷ 1 = 600`, not below 100 → `lo = 1`.\n\n`count += 4 - 1 = 3` for `[6]`, `[2, 6]` and `[5, 2, 6]` - the running total is 8.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [1, 10, 50, 100, 600],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "compare", 4: "active", 1: "muted", 2: "muted" },
            },
            {
              kind: "calc",
              left: "600",
              op: "÷",
              right: "1",
              result: "600",
              verdict: "too-big",
              verdictText: "600 ≥ 100 → lo = mid + 1",
            },
            { kind: "vars", items: [{ name: "count", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Return count = 8",
          body:
            "Every right end contributed `r + 1 - lo`: `1 + 2 + 2 + 3 = 8`.\n\nBuilding the prefix is O(n) and each of the n binary searches is O(log n) - more work than the sliding window, but a reusable pattern whenever products become sums or quotients.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "8", sub: "1 + 2 + 2 + 3" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "One window that never restarts: grow right, shrink left only while the product is too big.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if k <= 1: return 0",
        "count, left, product = 0, 0, 1",
        "for right in range(n):",
        "    product *= nums[right]",
        "    while product >= k:",
        "        product //= nums[left]",
        "        left += 1",
        "    count += right - left + 1",
        "return count",
      ],
      code: `def num_subarray_product_less_than_k(nums, k):
    if k <= 1:
        return 0
    count, left, product = 0, 0, 1
    for right in range(len(nums)):
        product *= nums[right]
        while product >= k:
            product //= nums[left]
            left += 1
        count += right - left + 1
    return count`,
      steps: [
        {
          title: "One window, two pointers",
          body:
            "Keep a window `[left..right]` whose product is always below `k`. `right` grows the window by one number; `left` shrinks it from the front only while the product is too big.\n\nWhen it is valid, **every** subarray ending at `right` and starting between `left` and `right` is valid too - that is why one window counts many subarrays at once.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "notice",
            title: "The k <= 1 guard",
            text: "All numbers are at least 1, so every product is at least 1. If k <= 1 nothing can be below k and the answer is 0 immediately.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "100" },
                { name: "left", value: "0" },
                { name: "product", value: "1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 0: product = 1 × 10 = 10",
          body:
            "`right` enters at index 0, so the window is `[0..0]` and the product becomes `1 × 10 = 10`.\n\nCompute it first; the shrink check comes after.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "1", op: "×", right: "10", result: "10" },
            { kind: "vars", items: [{ name: "product", value: "10" }] },
          ],
        },
        {
          title: "10 < 100 → count += 1",
          body:
            "`10 >= 100` is false, so the `while` loop never runs. The window is valid, and it has `right - left + 1 = 1` positions to start from: only `[10]`.\n\n`count` becomes 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "10",
              result: "10",
              verdict: "match",
              verdictText: "10 < 100 → no shrink",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "right = 1: product = 10 × 5 = 50",
          body: "Grow the window to `[0..1]`: the product is multiplied by `nums[1] = 5`, giving `10 × 5 = 50`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "10", op: "×", right: "5", result: "50" },
            { kind: "vars", items: [{ name: "product", value: "50" }] },
          ],
        },
        {
          title: "50 < 100 → count += 2",
          body:
            "Still below `k`, so nothing is removed and `right - left + 1 = 2` subarrays ending at 1 are valid: `[5]` and `[10, 5]`.\n\n`count` becomes 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "right", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "10",
              op: "×",
              right: "5",
              result: "50",
              verdict: "match",
              verdictText: "50 < 100 → no shrink",
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 2: product = 50 × 2 = 100",
          body:
            "Grow to `[0..2]`: `50 × 2 = 100`. This one is **not** below `k` - but we only compute here, the shrinking happens next.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "50", op: "×", right: "2", result: "100" },
            { kind: "vars", items: [{ name: "product", value: "100", state: "active" }] },
          ],
        },
        {
          title: "100 ≥ 100 → divide out 10",
          body:
            "The `while` condition is true, so the window sheds its leftmost number: `product //= nums[0]` gives `100 ÷ 10 = 10`, then `left` moves to 1.\n\n`10 >= 100` is false now, so the loop stops after one removal.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "out", 1: "active", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "100", op: "÷", right: "10", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "product", value: "10", state: "new" },
                { name: "left", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "10 < 100 → count += 2",
          body:
            "The window `[1..2] = [5, 2]` is valid again, and `right - left + 1 = 2`: the subarrays ending at 2 are `[2]` and `[5, 2]`.\n\n`count` becomes 5. Note `[10, 5, 2]` is gone - it was never counted.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "out", 1: "found", 2: "found" },
              pointers: [{ name: "right", index: 2, tone: "mint" }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "5", op: "×", right: "2", result: "10", verdict: "match", verdictText: "10 < 100 → no more shrink" },
            { kind: "vars", items: [{ name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "right = 3: product = 10 × 6 = 60",
          body: "Last number: grow to `[1..3]`, product `10 × 6 = 60` - below 100, so no shrink is needed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "10", op: "×", right: "6", result: "60" },
            { kind: "vars", items: [{ name: "product", value: "60" }] },
          ],
        },
        {
          title: "60 < 100 → count += 3",
          body:
            "`right - left + 1 = 3` valid subarrays end at 3: `[6]`, `[2, 6]` and `[5, 2, 6]`.\n\n`count = 5 + 3 = 8` - every valid subarray has been counted exactly once, and `right` visited each index once.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "out", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "right", index: 3, tone: "mint" }],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "10", op: "×", right: "6", result: "60", verdict: "match", verdictText: "60 < 100 → no shrink" },
            { kind: "vars", items: [{ name: "count", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Return count = 8",
          body:
            "Each index enters and leaves the window at most once, so the total work is O(n) with O(1) extra space - the optimal solution.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 5, 2, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "8", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
