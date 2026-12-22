import type { Lesson } from "../../lib/types";

export const sumOfSubarrayMinimums: Lesson = {
  question: 907,
  statement:
    "Given an array of integers `arr`, return the sum of `min(b)` over every subarray `b` of `arr`, modulo `10^9 + 7`. A subarray is a contiguous, non-empty slice of the array.",
  example: {
    input: "arr = [3,1,2,4]",
    output: "17",
    explanation:
      "The 10 subarrays have minima 3,1,2,4, 1,1,2, 1,1, 1 - they sum to 17.",
  },
  tags: ["Array", "Stack", "Monotonic Stack"],
  approaches: [
    {
      id: "enumerate-subarrays",
      name: "Enumerate subarrays",
      tagline: "For every start, grow the end and carry the minimum along. Add each minimum as you go.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 0..n-1:",
        "    current = arr[i]",
        "    for j in i..n-1:",
        "        current = min(current, arr[j])",
        "        total += current",
        "return total % (10**9 + 7)",
      ],
      code: `def sum_subarray_mins(arr):
    total = 0
    for i in range(len(arr)):
        current = arr[i]
        for j in range(i, len(arr)):
            current = min(current, arr[j])
            total += current
    return total % (10**9 + 7)`,
      steps: [
        {
          title: "Every subarray, one minimum",
          body:
            "A subarray is fixed by its start `i` and end `j`. For each start, grow the end and carry the minimum so far: the minimum of `[i..j]` is `min(min of [i..j-1], arr[j])`.\n\n`arr = [3, 1, 2, 4]` has 4·5/2 = 10 subarrays. `total` starts at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 1, 2, 4],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "subarrays", value: "10" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: the first minimum",
          body:
            "`current` starts as `arr[0] = 3`; extending to `j = 0` keeps `min(3, 3) = 3`. Add it: `total = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 1, 2, 4],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "running minimum", left: "min(3, 3)", op: "=", right: "current", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Extend to j = 1: min(3, 1) = 1",
          body:
            "The window `[0..1]` is `[3, 1]`. The new value 1 is smaller, so `current = 1`. Then `total = 3 + 1 = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "running minimum", left: "min(3, 1)", op: "=", right: "current", result: "1" },
            { kind: "calc", label: "add to total", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "j = 2, j = 3: the 1 stays the minimum",
          body:
            "Extending with 2 then 4 cannot lower the minimum: `min(1, 2) = 1`, `min(1, 4) = 1`. Two more subarrays, each worth 1, so `total = 4 + 1 + 1 = 6`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "current", value: "1" }, { name: "total", value: "6" }] },
          ],
        },
        {
          title: "i = 1: three subarrays worth 1",
          body:
            "Reset `current = arr[1] = 1`. Every window `[1..j]` has minimum 1 - three more 1s, so `total = 6 + 3 = 9`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 1, 2, 4],
              states: { 0: "out", 1: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
            },
            { kind: "vars", items: [{ name: "current", value: "1" }, { name: "total", value: "9" }] },
          ],
        },
        {
          title: "i = 2: 2 and 2",
          body: "`[2]` and `[2, 4]` both have minimum 2, so `total = 9 + 2 + 2 = 13`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 1, 2, 4],
              states: { 0: "out", 1: "out", 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 3 },
            },
            { kind: "vars", items: [{ name: "current", value: "2" }, { name: "total", value: "13" }] },
          ],
        },
        {
          title: "i = 3: just [4]",
          body:
            "The last start has one subarray: `[4]`, so `total = 13 + 4 = 17`. All 10 subarrays were visited.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 1, 2, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 3 },
            },
            { kind: "vars", items: [{ name: "current", value: "4" }, { name: "total", value: "17", state: "found" }] },
          ],
        },
        {
          title: "Return 17",
          body:
            "The sum of all subarray minima is 17. Correct, but each start rescans the tail - O(n²) minima, and recomputing each minimum naively would make it O(n³).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "17", sub: "O(n²) time · O(1) space" }],
        },
      ],
    },
    {
      id: "previous-next-smaller",
      name: "Previous / next smaller",
      tagline: "For each index, count how far it can stretch left and right as the minimum - then multiply.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(arr)",
        "for i in 0..n-1:                  # left distances",
        "    while stack and arr[top] > arr[i]: pop",
        "    left[i] = i - top if stack else i + 1",
        "    push i",
        "for i in n-1..0:                  # right distances",
        "    while stack and arr[top] >= arr[i]: pop",
        "    right[i] = top - i if stack else n - i",
        "    push i",
        "total = sum(arr[i] * left[i] * right[i])",
        "return total % MOD",
      ],
      code: `def sum_subarray_mins(arr):
    MOD = 10**9 + 7
    n = len(arr)

    left = [0] * n
    stack = []
    for i in range(n):
        while stack and arr[stack[-1]] > arr[i]:
            stack.pop()
        left[i] = i - stack[-1] if stack else i + 1
        stack.append(i)

    right = [0] * n
    stack = []
    for i in range(n - 1, -1, -1):
        while stack and arr[stack[-1]] >= arr[i]:
            stack.pop()
        right[i] = stack[-1] - i if stack else n - i
        stack.append(i)

    return sum(arr[i] * left[i] * right[i] for i in range(n)) % MOD`,
      steps: [
        {
          title: "Count subarrays per minimum",
          body:
            "Instead of listing subarrays, ask: **for each index i, how many subarrays is arr[i] the minimum of?** If `left[i]` is how far it extends left and `right[i]` how far right, that count is `left[i] × right[i]`, so its share is `arr[i] × left[i] × right[i]`.\n\nBoth distances come from one monotonic stack each.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [3, 1, 2, 4] },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "Left pass, i = 0: stack empty",
          body:
            "The stack keeps indices with increasing values. For `i = 0` nothing is before it, so `left[0] = i + 1 = 1`.\n\nPush 0.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "arr", values: [3, 1, 2, 4], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "stack", label: "stack (indices)", items: [{ value: "0 · 3", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "left[0]", value: "1" }] },
          ],
        },
        {
          title: "i = 1: 3 > 1 → pop index 0",
          body:
            "Compare the top value with the incoming one: `arr[0] = 3 > arr[1] = 1`. The 3 can never be the minimum of a subarray that contains index 1, so pop it.\n\nNow the stack is empty, so `left[1] = 1 + 1 = 2`: the 1 can reach index 1 and index 0.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [3, 1, 2, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "3 > 1", tone: "muted" }],
            },
            { kind: "calc", left: "3", op: ">", right: "1", result: "pop", verdictText: "top can no longer be the minimum" },
            { kind: "vars", items: [{ name: "left[1]", value: "2" }] },
          ],
        },
        {
          title: "i = 2, i = 3: no pops",
          body:
            "`arr[1] = 1 < 2` and `arr[2] = 2 < 4`, so nothing is popped. `left[2] = 2 - 1 = 1` and `left[3] = 3 - 2 = 1`.\n\nThe left counts are complete: `[1, 2, 1, 1]`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "arr", values: [3, 1, 2, 4], states: { 0: "out", 1: "visited", 2: "visited", 3: "active" }, pointers: [{ name: "i", index: 3 }] },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "1 · 1" }, { value: "2 · 2" }, { value: "3 · 4", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "left", values: [1, 2, 1, 1] },
          ],
        },
        {
          title: "Right pass, i = 3: right[3] = 1",
          body:
            "Now walk from the right. For `i = 3` the stack is empty, so `right[3] = n - i = 4 - 3 = 1`.\n\nPush 3.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "array", label: "arr", values: [3, 1, 2, 4], states: { 3: "active" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "stack", label: "stack (indices)", items: [{ value: "3 · 4", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "right[3]", value: "1" }] },
          ],
        },
        {
          title: "i = 2: 4 ≥ 2 → pop, right[2] = 2",
          body:
            "The right pass pops on `>=`, not `>`: an equal value on the right must own the subarray instead, or it would be counted twice.\n\n`arr[3] = 4 >= arr[2] = 2` → pop 3. The stack is empty, so `right[2] = 4 - 2 = 2` (ends 2 and 3). Push 2.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "array", label: "arr", values: [3, 1, 2, 4], states: { 2: "active", 3: "out" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "calc", left: "4", op: "≥", right: "2", result: "pop" },
            { kind: "stack", label: "stack (indices)", items: [{ value: "2 · 2", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 1: 2 ≥ 1 → pop, right[1] = 3",
          body:
            "Pop index 2 (value 2). The stack is empty again, so `right[1] = 4 - 1 = 3` (ends 1, 2, 3). Push 1.\n\nRight counts so far: `[?, 3, 2, 1]`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "array", label: "arr", values: [3, 1, 2, 4], states: { 1: "active", 2: "out", 3: "out" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "2", op: "≥", right: "1", result: "pop" },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 · 1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 0: 1 < 3 stops the pop",
          body:
            "`arr[1] = 1` is **strictly** smaller than 3, so it stays on the stack: `right[0] = 1 - 0 = 1`. The first smaller element to the right of index 0 is index 1.\n\nRight counts complete: `[1, 3, 2, 1]`.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "array", label: "arr", values: [3, 1, 2, 4], states: { 0: "active", 1: "visited" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 · 1" }, { value: "0 · 3", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "right", value: "[1, 3, 2, 1]" }] },
          ],
        },
        {
          title: "Multiply: value × left × right",
          body:
            "For each index the share is `arr[i] × left[i] × right[i]`. Compute the products one at a time: `3·1·1 = 3`, `1·2·3 = 6`, `2·1·2 = 4`, `4·1·1 = 4`.\n\nRunning total: 3 → 9 → 13 → 17.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "index 1 share", left: "1 × 2", op: "×", right: "3", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "3·1·1", value: "3" },
                { name: "1·2·3", value: "6" },
                { name: "2·1·2", value: "4" },
                { name: "4·1·1", value: "4" },
                { name: "total", value: "17", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 17",
          body:
            "Sum of the shares: 3 + 6 + 4 + 4 = 17. Each index is pushed and popped once per pass, so the whole thing is O(n) time and O(n) space.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [{ kind: "answer", label: "return", value: "17", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "one-pass-contribution",
      name: "One-pass contribution",
      tagline: "Settle each index's contribution the moment a smaller value pops it. A sentinel flushes the rest.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []                       # indices, values increasing",
        "total = 0",
        "for i, x in enumerate(arr + [0]): # sentinel 0 flushes the stack",
        "    while stack and arr[top] >= x:",
        "        j = pop()",
        "        left = j - top if stack else j + 1",
        "        right = i - j",
        "        total += arr[j] * left * right",
        "    push i",
        "return total % MOD",
      ],
      code: `def sum_subarray_mins(arr):
    MOD = 10**9 + 7
    stack = []
    total = 0
    for i, x in enumerate(arr + [0]):
        while stack and arr[stack[-1]] >= x:
            j = stack.pop()
            left = j - stack[-1] if stack else j + 1
            right = i - j
            total += arr[j] * left * right
        stack.append(i)
    return total % MOD`,
      steps: [
        {
          title: "One pass, settle on pop",
          body:
            "The two-pass version stores left and right arrays. We can do it live: keep a stack of indices with increasing values, and the moment a smaller value arrives, pop the top and **settle its contribution immediately**.\n\nAppend a sentinel `0` so every index is popped by the end. Stack empty, `total = 0`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr + sentinel",
              values: [3, 1, 2, 4, 0],
              indexLabels: [0, 1, 2, 3, "end"],
              states: { 4: "muted" },
              caption: "index 4 is a sentinel, not part of arr",
            },
            { kind: "stack", label: "stack (indices)", items: [] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 0, x = 3: push",
          body: "The stack is empty, so there is nothing to pop - just push index 0 (value 3).",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "arr + sentinel", values: [3, 1, 2, 4, 0], indexLabels: [0, 1, 2, 3, "end"], states: { 0: "active", 4: "muted" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "stack", label: "stack (indices)", items: [{ value: "0 · 3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 1, x = 1: 3 ≥ 1 → pop",
          body:
            "Compare the top value with the incoming value: `3 ≥ 1` is true, so index 0 can never be a minimum again - pop it.\n\nNow measure it: nothing sits below, so `left = 0 + 1 = 1`; `right = 1 - 0 = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "arr + sentinel", values: [3, 1, 2, 4, 0], indexLabels: [0, 1, 2, 3, "end"], states: { 0: "compare", 1: "active", 4: "muted" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "3", op: "≥", right: "1", result: "pop" },
            { kind: "calc", label: "left (no stack below)", left: "j + 1", op: "=", right: "left", result: "1" },
            { kind: "calc", label: "right", left: "i − j", op: "=", right: "right", result: "1 − 0 = 1" },
          ],
        },
        {
          title: "Span 1 × 1 → add 3 × 1 = 3",
          body:
            "The 3 is the minimum of `left × right = 1 × 1 = 1` subarray - only `[3]` itself. Its contribution is `3 × 1 = 3`, so `total = 3`.\n\nThen push index 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "span = left × right", left: "1", op: "×", right: "1", result: "1" },
            { kind: "calc", label: "contribution = value × span", left: "3", op: "×", right: "1", result: "3" },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 · 1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "i = 2, x = 2: 1 < 2 → push",
          body: "`1 ≥ 2` is false, so nothing pops. Push index 2 (value 2).",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "arr + sentinel", values: [3, 1, 2, 4, 0], indexLabels: [0, 1, 2, 3, "end"], states: { 0: "out", 1: "visited", 2: "active", 4: "muted" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "calc", left: "1", op: "≥", right: "2", result: "false → no pop" },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 · 1" }, { value: "2 · 2", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 3, x = 4: push again",
          body: "`2 ≥ 4` is false → push index 3. The stack is now fully increasing: values 1, 2, 4.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "arr + sentinel", values: [3, 1, 2, 4, 0], indexLabels: [0, 1, 2, 3, "end"], states: { 0: "out", 1: "visited", 2: "visited", 3: "active", 4: "muted" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 · 1" }, { value: "2 · 2" }, { value: "3 · 4", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Sentinel i = 4: pop the 4",
          body:
            "The sentinel `0` is smaller than everything. First compare `4 ≥ 0` → pop index 3.\n\nMeasure: index 2 sits below → `left = 3 - 2 = 1`; `right = 4 - 3 = 1`. Span `1 × 1 = 1`, contribution `4 × 1 = 4`, total 3 + 4 = 7.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "arr + sentinel", values: [3, 1, 2, 4, 0], indexLabels: [0, 1, 2, 3, "end"], states: { 0: "out", 1: "visited", 2: "visited", 3: "compare", 4: "active" } },
            { kind: "calc", left: "4", op: "≥", right: "0", result: "pop" },
            { kind: "calc", label: "span = left × right", left: "1", op: "×", right: "1", result: "1" },
            { kind: "calc", label: "contribution", left: "4", op: "×", right: "1", result: "4" },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 · 1" }, { value: "2 · 2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "total", value: "7" }] },
          ],
        },
        {
          title: "Pop the 2: span 1 × 2 = 2",
          body:
            "Next top is index 2 (value 2), still `2 ≥ 0` → pop. Below it sits index 1 → `left = 2 - 1 = 1`; `right = 4 - 2 = 2` (ends 2 and 3).\n\nSpan 2, contribution `2 × 2 = 4`, total 7 + 4 = 11.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2", op: "≥", right: "0", result: "pop" },
            { kind: "calc", label: "span = left × right", left: "1", op: "×", right: "2", result: "2" },
            { kind: "calc", label: "contribution", left: "2", op: "×", right: "2", result: "4" },
            { kind: "stack", label: "stack (indices)", items: [{ value: "1 · 1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "total", value: "11" }] },
          ],
        },
        {
          title: "Pop the 1: span 2 × 3 = 6",
          body:
            "Last pop: index 1 (value 1), `1 ≥ 0`. The stack is empty below it → `left = 1 + 1 = 2` (starts 0 or 1); `right = 4 - 1 = 3` (ends 1, 2, 3).\n\nSpan 6, contribution `1 × 6 = 6`, total 11 + 6 = 17.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "≥", right: "0", result: "pop" },
            { kind: "calc", label: "span = left × right", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", label: "contribution", left: "1", op: "×", right: "6", result: "6" },
            { kind: "stack", label: "stack (indices)", items: [] },
            { kind: "vars", items: [{ name: "total", value: "17", state: "found" }] },
          ],
        },
        {
          title: "Return 17",
          body:
            "Every index was pushed once and popped once: O(n) time, O(n) space, and no left/right arrays.\n\n3 + 4 + 4 + 6 = 17.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "17", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
