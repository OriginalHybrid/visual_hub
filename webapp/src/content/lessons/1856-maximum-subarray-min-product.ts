import type { Lesson } from "../../lib/types";

export const maximumSubarrayMinProduct: Lesson = {
  question: 1856,
  statement:
    "The min-product of an array is its minimum value multiplied by the sum of its elements. Given an array `nums` of positive integers, return the maximum min-product over all non-empty subarrays of `nums`, modulo `10^9 + 7`. The answer is computed before taking the modulo.",
  example: {
    input: "nums = [1,2,3,2]",
    output: "14",
    explanation: "The subarray [2,3,2] has minimum 2 and sum 7, giving min-product 14 - the largest of any subarray.",
  },
  tags: ["Array", "Stack", "Monotonic Stack", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every subarray, carrying its minimum and sum as it grows.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    low, total = nums[i], 0",
        "    for j in i..n-1:",
        "        total += nums[j]",
        "        low = min(low, nums[j])",
        "        best = max(best, low * total)",
        "return best % (10**9 + 7)",
      ],
      code: `def max_sum_min_product(nums):
    best = 0
    for i in range(len(nums)):
        low, total = nums[i], 0
        for j in range(i, len(nums)):
            total += nums[j]
            low = min(low, nums[j])
            best = max(best, low * total)
    return best % (10**9 + 7)`,
      steps: [
        {
          title: "Every subarray, priced",
          body:
            "A subarray's min-product is `(its minimum) × (its sum)`. The literal way: fix a start `i`, extend the end `j`, and keep the running minimum `low` and running sum `total`.\n\nExtending costs O(1), so all n(n+1)/2 subarrays - here 4·5/2 = **10** - cost O(n²) in total.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "bars", label: "nums", values: [1, 2, 3, 2] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "subarrays", value: "10" },
              ],
            },
          ],
        },
        {
          title: "i = 0: the 1 caps everything",
          body:
            "Start at index 0. The minimum stays `low = 1` while `total` grows 1 → 3 → 6 → 8, so the products are 1, 3, 6 and 8.\n\n`best` becomes 8 for the whole array [1, 2, 3, 2].",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "j = 3", left: "1", op: "×", right: "8", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "low", value: "1" },
                { name: "total", value: "8" },
                { name: "best", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: [2, 3, 2] wins",
          body:
            "Now the start is the 2. Totals are 2, 5, 7 and `low` stays 2, giving products 4, 10 and 14.\n\nThe subarray [2, 3, 2] sets `best = 14`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "out", 1: "active", 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "j = 3", left: "2", op: "×", right: "7", result: "14" },
            {
              kind: "vars",
              items: [
                { name: "low", value: "2" },
                { name: "total", value: "7" },
                { name: "best", value: "14", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: the 2 drags it down",
          body:
            "Starting at the 3: j = 2 gives `3 × 3 = 9`; then the 2 arrives, so `low = 2` and `total = 5` → 10.\n\nStill below 14 - `best` does not move.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "j = 3",
              left: "2",
              op: "×",
              right: "5",
              result: "10",
              verdict: "too-small",
              verdictText: "10 < best 14",
            },
            { kind: "vars", items: [{ name: "best", value: "14" }] },
          ],
        },
        {
          title: "i = 3: a single 2",
          body: "The last subarray is just [2]: `2 × 2 = 4`. No improvement.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "too-small", verdictText: "4 < best 14" },
          ],
        },
        {
          title: "Return 14",
          body:
            "The maximum min-product is 14; `14 % (10^9 + 7)` is still 14. Ten subarrays checked - correct, but quadratic.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 1: "found", 2: "found", 3: "found" },
              caption: "the winning subarray [2, 3, 2]",
            },
            { kind: "answer", label: "return", value: "14", sub: "brute force · O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "expand-around-minimum",
      name: "Expand around each minimum",
      tagline: "Every subarray has a minimum - make each element the minimum and take its widest window.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "prefix[0] = 0; prefix[k+1] = prefix[k] + nums[k]",
        "best = 0",
        "for i in 0..n-1:",
        "    lo = i",
        "    while lo > 0 and nums[lo-1] >= nums[i]: lo -= 1",
        "    hi = i",
        "    while hi < n-1 and nums[hi+1] >= nums[i]: hi += 1",
        "    total = prefix[hi+1] - prefix[lo]",
        "    best = max(best, nums[i] * total)",
        "return best % (10**9 + 7)",
      ],
      code: `def max_sum_min_product(nums):
    n = len(nums)
    prefix = [0] * (n + 1)
    for k, x in enumerate(nums):
        prefix[k + 1] = prefix[k] + x
    best = 0
    for i in range(n):
        lo = i
        while lo > 0 and nums[lo - 1] >= nums[i]:
            lo -= 1
        hi = i
        while hi < n - 1 and nums[hi + 1] >= nums[i]:
            hi += 1
        total = prefix[hi + 1] - prefix[lo]
        best = max(best, nums[i] * total)
    return best % (10**9 + 7)`,
      steps: [
        {
          title: "Every subarray has a minimum",
          body:
            "Whatever subarray we pick, one of its elements is the minimum - call it `nums[i]`. If we decide that `i` is the minimum, the best subarray is the **widest** window around `i` in which every value is `>= nums[i]`: all values are positive, so a wider window only adds to the sum.\n\nPrefix sums make the window sum O(1): `prefix[hi+1] - prefix[lo]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "bars", label: "nums", values: [1, 2, 3, 2] },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "[0, 1, 3, 6, 8]" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: the window spans everything",
          body:
            "Start at `i = 0` with `lo = hi = 0`. `lo` is already at the left edge. Moving right: `2 >= 1`, `3 >= 1`, `2 >= 1` - all pass, so `hi = 3`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "3" }] },
          ],
        },
        {
          title: "i = 0: sum 8 → product 8",
          body:
            "The window is [0..3]: `total = prefix[4] - prefix[0] = 8 - 0 = 8`, and the minimum is `nums[0] = 1`.\n\n`1 × 8 = 8` → `best = 8`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited" },
              caption: "window [0..3] · min = 1",
            },
            { kind: "calc", label: "total", left: "8", op: "−", right: "0", result: "8" },
            { kind: "calc", label: "min-product", left: "1", op: "×", right: "8", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "8", state: "new" }] },
          ],
        },
        {
          title: "i = 1: the 1 blocks the left",
          body:
            "`i = 1`, value 2. Can `lo` move left? `nums[0] = 1 >= 2` is false - the 1 would become the minimum. So `lo` stays at 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "bars", label: "nums", values: [1, 2, 3, 2], states: { 0: "muted", 1: "active" }, pointers: [{ name: "lo", index: 1 }] },
            { kind: "calc", left: "1", op: "≥", right: "2", result: "False", verdictText: "stop expanding left" },
            { kind: "vars", items: [{ name: "best", value: "8" }] },
          ],
        },
        {
          title: "i = 1: the right side expands",
          body:
            "To the right, `3 >= 2` and `2 >= 2` both pass, so `hi = 3`. The window is [1..3] - exactly the subarray [2, 3, 2].",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "muted", 1: "active", 2: "visited", 3: "visited" },
              caption: "window [1..3] · min = 2",
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "lo", value: "1" }, { name: "hi", value: "3" }] },
          ],
        },
        {
          title: "i = 1: sum 7 → product 14",
          body:
            "`total = prefix[4] - prefix[1] = 8 - 1 = 7` and the minimum is 2: `2 × 7 = 14` → `best = 14`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "muted", 1: "active", 2: "compare", 3: "compare" },
              caption: "window [1..3] · min = 2",
            },
            { kind: "calc", label: "total", left: "8", op: "−", right: "1", result: "7" },
            { kind: "calc", label: "min-product", left: "2", op: "×", right: "7", result: "14" },
            { kind: "vars", items: [{ name: "best", value: "14", state: "found" }] },
          ],
        },
        {
          title: "i = 2: a narrow window",
          body:
            "Value 3: left neighbour is 2 (`< 3`) and right neighbour is 2 (`< 3`), so the window is just [2..2].\n\n`3 × 3 = 9` - below 14.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 2: "active" },
              caption: "window [2..2] · min = 3",
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "too-small", verdictText: "9 < best 14" },
            { kind: "vars", items: [{ name: "best", value: "14" }] },
          ],
        },
        {
          title: "i = 3: ties best, then return",
          body:
            "Value 2 at index 3: expand left through `3 >= 2` and `2 >= 2`, stop at `1 < 2` → `lo = 1`; `hi = 3`. `total = prefix[4] - prefix[1] = 7`, `2 × 7 = 14` - it ties `best`.\n\nAll minima tried: return `14 % (10^9 + 7) = 14`. Expanding both sides can still be quadratic (think all equal values).",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 1: "compare", 2: "compare", 3: "active" },
              caption: "window [1..3] · min = 2",
            },
            { kind: "calc", left: "2", op: "×", right: "7", result: "14" },
            { kind: "answer", label: "return", value: "14", sub: "expand around minimum · O(n²) worst · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack + prefix sums",
      tagline: "One sweep: a smaller value popping the stack prices the popped element's whole window at once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix[0] = 0; prefix[k+1] = prefix[k] + nums[k]",
        "best = 0; stack = []            # indices, values increasing",
        "for i in 0..n:                  # i = n is a sentinel",
        "    x = nums[i] if i < n else 0",
        "    while stack and nums[stack[-1]] >= x:",
        "        h = nums[stack.pop()]",
        "        left = stack[-1] if stack else -1",
        "        best = max(best, h * (prefix[i] - prefix[left + 1]))",
        "    stack.append(i)",
        "return best % (10**9 + 7)",
      ],
      code: `def max_sum_min_product(nums):
    MOD = 10**9 + 7
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x
    best, stack = 0, []
    for i in range(n + 1):
        x = nums[i] if i < n else 0
        while stack and nums[stack[-1]] >= x:
            h = nums[stack.pop()]
            left = stack[-1] if stack else -1
            best = max(best, h * (prefix[i] - prefix[left + 1]))
        stack.append(i)
    return best % MOD`,
      steps: [
        {
          title: "Each pop prices one window",
          body:
            "The stack keeps indices whose `nums` values only increase from bottom to top. When a smaller value `x` arrives at `i`, the index on top has found its **right wall** `i`, and its **left wall** is the index below it on the stack.\n\nPopping it prices its whole window in one shot: `h × (prefix[i] - prefix[left + 1])`. A sentinel 0 at `i = n` flushes the rest.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "bars", label: "nums", values: [1, 2, 3, 2] },
            { kind: "stack", label: "stack (indices)", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: "[0, 1, 3, 6, 8]" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: push the 1",
          body: "The stack is empty, so nothing pops. Push index 0 - it waits for a smaller value on its right.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "bars", label: "nums", values: [1, 2, 3, 2], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "stack", label: "stack (indices)", items: [{ value: "0 · h=1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 1, 2: taller values join",
          body:
            "`1 >= 2` is false and `2 >= 3` is false - the wall keeps rising. After pushing, the stack is [0, 1, 2] with values 1, 2, 3 from bottom to top.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "bars", label: "nums", values: [1, 2, 3, 2], states: { 1: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "0 · h=1" }, { value: "1 · h=2" }, { value: "2 · h=3", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 3: the 2 pops the 3",
          body:
            "`nums[3] = 2` is not bigger than the top 3, so pop index 2: `h = 3`, `left = 1` (the new top). Window sum = `prefix[3] - prefix[2] = 6 - 3 = 3`.\n\n`3 × 3 = 9` - `best` becomes 9.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "bars", label: "nums", values: [1, 2, 3, 2], states: { 2: "compare", 3: "active" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "calc", left: "3", op: "≥", right: "2", result: "True", verdictText: "pop index 2" },
            { kind: "calc", label: "window sum", left: "6", op: "−", right: "3", result: "3" },
            { kind: "calc", label: "min-product", left: "3", op: "×", right: "3", result: "9" },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "0 · h=1" }, { value: "1 · h=2", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "9", state: "new" }] },
          ],
        },
        {
          title: "i = 3: the 2 pops the 2 too",
          body:
            "The top is now index 1 with value 2, and `2 >= 2` is still true - equal values pop as well, so each window is attributed to its rightmost minimum. `left = 0`, window sum = `prefix[3] - prefix[1] = 6 - 1 = 5`.\n\n`2 × 5 = 10` → `best = 10`. Then index 3 is pushed.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "bars", label: "nums", values: [1, 2, 3, 2], states: { 1: "compare", 3: "active" } },
            { kind: "calc", left: "2", op: "≥", right: "2", result: "True", verdictText: "pop index 1" },
            { kind: "calc", label: "window sum", left: "6", op: "−", right: "1", result: "5" },
            { kind: "calc", label: "min-product", left: "2", op: "×", right: "5", result: "10" },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "0 · h=1" }, { value: "3 · h=2", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "best", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Sentinel: the 2 gets the full window",
          body:
            "`i = 4` is the sentinel with `x = 0`. Pop index 3: `h = 2`, `left = 0`, window sum = `prefix[4] - prefix[1] = 8 - 1 = 7`.\n\n`2 × 7 = 14` → new `best` - the winning subarray [2, 3, 2].",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 1: "found", 2: "found", 3: "found" },
              caption: "window [1..3] · min = 2",
            },
            { kind: "calc", label: "window sum", left: "8", op: "−", right: "1", result: "7" },
            { kind: "calc", label: "min-product", left: "2", op: "×", right: "7", result: "14" },
            { kind: "stack", label: "stack (indices)", items: [{ value: "0 · h=1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "14", state: "found" }] },
          ],
        },
        {
          title: "Sentinel: the 1 is last",
          body:
            "Pop index 0: `h = 1`, `left = -1`, window sum = `prefix[4] - prefix[0] = 8`. `1 × 8 = 8` - below 14. The stack is empty.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "bars",
              label: "nums",
              values: [1, 2, 3, 2],
              states: { 0: "compare", 1: "visited", 2: "visited", 3: "visited" },
              caption: "window [0..3] · min = 1",
            },
            { kind: "calc", label: "window sum", left: "8", op: "−", right: "0", result: "8" },
            {
              kind: "calc",
              label: "min-product",
              left: "1",
              op: "×",
              right: "8",
              result: "8",
              verdict: "too-small",
              verdictText: "8 < best 14",
            },
            { kind: "stack", label: "stack (indices)", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "best", value: "14" }] },
          ],
        },
        {
          title: "Return 14",
          body:
            "Every index is pushed and popped once, so the sweep is O(n) - each pop does O(1) work. `14 % (10^9 + 7) = 14`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "bars", label: "nums", values: [1, 2, 3, 2], states: { 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "14", sub: "monotonic stack · O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
