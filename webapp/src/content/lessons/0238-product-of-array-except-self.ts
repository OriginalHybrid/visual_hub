import type { Lesson } from "../../lib/types";

export const productOfArrayExceptSelf: Lesson = {
  question: 238,
  statement:
    "Given an integer array `nums`, return an array `answer` where `answer[i]` is the product of every element of `nums` except `nums[i]`. The algorithm must run in O(n) time and must not use division - so the total product cannot simply be split.",
  example: {
    input: "nums = [1, 2, 3, 4]",
    output: "[24, 12, 8, 6]",
    explanation: "24 = 2·3·4, 12 = 1·3·4, 8 = 1·2·4 and 6 = 1·2·3.",
  },
  tags: ["Array", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every index, multiply all the other elements. Literal, quadratic, no tricks.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "for i in range(n):",
        "    for j in range(n):",
        "        if j == i: continue",
        "        answer[i] *= nums[j]",
        "return answer",
      ],
      code: `def product_except_self(nums):
    n = len(nums)
    answer = [1] * n
    for i in range(n):
        for j in range(n):
            if j != i:
                answer[i] *= nums[j]
    return answer`,
      steps: [
        {
          title: "answer starts as all 1s",
          body:
            "1 is the identity for multiplication, so `answer = [1, 1, 1, 1]` is a neutral start. For each `i`, the inner loop multiplies every `nums[j]` with `j != i` into `answer[i]`.\n\nThe outer loop begins at `i = 0`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "answer", values: [1, 1, 1, 1] },
          ],
        },
        {
          title: "i = 0: skip 1, multiply 2·3·4",
          body:
            "`j` walks every index. At `j = 0`, `j == i`, so `nums[0] = 1` is skipped - the element itself never enters its own product. The rest multiply in order: `1 × 2 = 2`, `2 × 3 = 6`, `6 × 4 = 24`.\n\nSo `answer[0]` becomes 24.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "active", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j = 0", value: "j == i → skip", state: "muted" },
                { name: "j = 1", value: "1 × 2 = 2" },
                { name: "j = 2", value: "2 × 3 = 6" },
                { name: "j = 3", value: "6 × 4 = 24", state: "found" },
              ],
            },
            { kind: "array", label: "answer", values: [24, 1, 1, 1], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1: skip 2, multiply 1·3·4",
          body:
            "Now `nums[1] = 2` is the element left out. `1 × 1 = 1`, `1 × 3 = 3`, `3 × 4 = 12` → `answer[1] = 12`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 1: "muted", 0: "active", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j = 0", value: "1 × 1 = 1" },
                { name: "j = 1", value: "j == i → skip", state: "muted" },
                { name: "j = 2", value: "1 × 3 = 3" },
                { name: "j = 3", value: "3 × 4 = 12", state: "found" },
              ],
            },
            { kind: "array", label: "answer", values: [24, 12, 1, 1], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "i = 2: skip 3, multiply 1·2·4",
          body:
            "`nums[2] = 3` is skipped: `1 × 1 = 1`, `1 × 2 = 2`, `2 × 4 = 8` → `answer[2] = 8`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 2: "muted", 0: "active", 1: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j = 0", value: "1 × 1 = 1" },
                { name: "j = 1", value: "1 × 2 = 2" },
                { name: "j = 2", value: "j == i → skip", state: "muted" },
                { name: "j = 3", value: "2 × 4 = 8", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "answer",
              values: [24, 12, 8, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "i = 3: skip 4, multiply 1·2·3",
          body:
            "Last index: `nums[3] = 4` is skipped and `1 × 1 = 1`, `1 × 2 = 2`, `2 × 3 = 6` → `answer[3] = 6`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 3: "muted", 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j = 0", value: "1 × 1 = 1" },
                { name: "j = 1", value: "1 × 2 = 2" },
                { name: "j = 2", value: "2 × 3 = 6" },
                { name: "j = 3", value: "j == i → skip", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "answer",
              values: [24, 12, 8, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return [24, 12, 8, 6]",
          body:
            "Every index multiplied n−1 other elements, so the total work is n(n−1) multiplications: O(n²). Correct - but the same partial products are recomputed over and over, which the next approach fixes.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [24, 12, 8, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[24, 12, 8, 6]", sub: "O(n²) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "prefix-suffix-arrays",
      name: "Prefix and suffix arrays",
      tagline: "Precompute the product left of every index and right of every index, then multiply the two.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix[0] = 1                                  # nothing on the left",
        "for i in 1..n-1: prefix[i] = prefix[i-1] * nums[i-1]",
        "suffix[n-1] = 1                                # nothing on the right",
        "for i in n-2..0: suffix[i] = suffix[i+1] * nums[i+1]",
        "for i in 0..n-1: answer[i] = prefix[i] * suffix[i]",
        "return answer",
      ],
      code: `def product_except_self(nums):
    n = len(nums)
    prefix = [1] * n
    suffix = [1] * n
    for i in range(1, n):
        prefix[i] = prefix[i - 1] * nums[i - 1]
    for i in range(n - 2, -1, -1):
        suffix[i] = suffix[i + 1] * nums[i + 1]
    answer = [prefix[i] * suffix[i] for i in range(n)]
    return answer`,
      steps: [
        {
          title: "prefix[i] = product of everything left",
          body:
            "For index `i`, the product of all the *other* elements is (product on the left) × (product on the right). Build those two helper arrays once and every index becomes a single multiplication.\n\n`prefix[0] = 1`: nothing is left of index 0, and the empty product is 1.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "prefix[0]", value: "1 (empty product)" }] },
          ],
        },
        {
          title: "suffix[i] = product of everything right",
          body:
            "Symmetric definition: `suffix[i]` is the product of `nums[i+1..n-1]`, and `suffix[n-1] = 1` because nothing is right of the last index.\n\nAfter both passes, `answer[i] = prefix[i] × suffix[i]` covers every element exactly once - except `nums[i]` itself.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "suffix[3]", value: "1 (empty product)" }] },
          ],
        },
        {
          title: "Prefix pass: prefix[2] = 1 × 2 = 2",
          body:
            "Sweep left to right: `prefix[i] = prefix[i-1] × nums[i-1]` extends the running product by the element just passed.\n\nAt `i = 2`: `prefix[1] × nums[1] = 1 × 2 = 2`. The pass finishes with `prefix = [1, 1, 2, 6]`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "prefix[2] = prefix[1] × nums[1]", left: "1", op: "×", right: "2", result: "2" },
            { kind: "array", label: "prefix", values: [1, 1, 2, 6], states: { 2: "found" } },
          ],
        },
        {
          title: "Suffix pass: suffix[1] = 4 × 3 = 12",
          body:
            "Sweep right to left: `suffix[i] = suffix[i+1] × nums[i+1]`.\n\nAt `i = 1`: `suffix[2] × nums[2] = 4 × 3 = 12`. Final suffix array: `[24, 12, 4, 1]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 1: "active", 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "suffix[1] = suffix[2] × nums[2]", left: "4", op: "×", right: "3", result: "12" },
            { kind: "array", label: "suffix", values: [24, 12, 4, 1], states: { 1: "found" } },
          ],
        },
        {
          title: "answer[0] = 1 × 24 = 24",
          body:
            "Now each index is assembled from the two precomputed products: at index 0, `prefix[0] = 1` (nothing on the left) times `suffix[0] = 24` (2·3·4).\n\n`1 × 24 = 24`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4], states: { 0: "active" } },
            { kind: "array", label: "prefix", values: [1, 1, 2, 6], states: { 0: "active" } },
            { kind: "array", label: "suffix", values: [24, 12, 4, 1], states: { 0: "active" } },
            { kind: "calc", label: "answer[0]", left: "1", op: "×", right: "24", result: "24" },
          ],
        },
        {
          title: "All four products",
          body:
            "Repeating the multiplication for the remaining indices: `[1×24, 1×12, 2×4, 6×1] = [24, 12, 8, 6]`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "answer[0]", value: "1 × 24 = 24" },
                { name: "answer[1]", value: "1 × 12 = 12" },
                { name: "answer[2]", value: "2 × 4 = 8" },
                { name: "answer[3]", value: "6 × 1 = 6" },
              ],
            },
            {
              kind: "array",
              label: "answer",
              values: [24, 12, 8, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return [24, 12, 8, 6]",
          body:
            "Three linear passes: O(n) time. But `prefix` and `suffix` each cost n slots - the next approach stores the same information using the output array itself.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "[24, 12, 8, 6]", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "running-suffix",
      name: "Prefix in output + running suffix",
      tagline: "Store the prefix product in the answer itself, then sweep right-to-left multiplying by a running suffix.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "answer[0] = 1",
        "for i in 1..n-1: answer[i] = answer[i-1] * nums[i-1]",
        "right = 1",
        "for i in n-1..0:",
        "    answer[i] *= right",
        "    right *= nums[i]",
        "return answer",
      ],
      code: `def product_except_self(nums):
    n = len(nums)
    answer = [1] * n
    for i in range(1, n):
        answer[i] = answer[i - 1] * nums[i - 1]
    right = 1
    for i in range(n - 1, -1, -1):
        answer[i] *= right
        right *= nums[i]
    return answer`,
      steps: [
        {
          title: "answer[0] = 1: empty prefix",
          body:
            "The prefix array from the previous approach can live inside the output: `answer[i]` first holds the product of everything left of `i`, then gets multiplied by the product of everything right.\n\nIndex 0 has nothing on its left, so it starts at 1.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "answer", values: [1, 1, 1, 1] },
          ],
        },
        {
          title: "Prefix pass: answer[2] = 1 × 2 = 2",
          body:
            "`answer[i] = answer[i-1] × nums[i-1]` extends the running prefix by the element just passed - no separate prefix array needed.\n\nAt `i = 2`: `1 × 2 = 2`; the pass finishes with `[1, 1, 2, 6]`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            { kind: "array", label: "answer", values: [1, 1, 2, 6], states: { 2: "found" } },
          ],
        },
        {
          title: "right = 1: the empty suffix",
          body:
            "The right side needs no array at all: a single scalar `right` holds the product of everything after the current index, and it moves with the sweep. It starts at 1 because nothing is after the last index.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [1, 1, 2, 6],
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "right", value: "1" }] },
          ],
        },
        {
          title: "i = 3: 6 × 1 = 6, then right = 4",
          body:
            "Order matters. First multiply: `answer[3] = 6 × right(1) = 6`. Only then fold `nums[3] = 4` into `right`: `1 × 4 = 4`, ready for the next index.\n\nIf `right` were updated first, index 3 would get the wrong product.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "answer[3] *= right", left: "6", op: "×", right: "1", result: "6" },
            { kind: "calc", label: "then grow right", left: "1", op: "×", right: "4", result: "4" },
            { kind: "array", label: "answer", values: [1, 1, 2, 6], states: { 3: "found" } },
          ],
        },
        {
          title: "i = 2: 2 × 4 = 8, then right = 12",
          body:
            "`answer[2] = 2 × 4 = 8` - the 4 covers everything right of index 2. Then `right = 4 × nums[2] = 4 × 3 = 12` so that index 1 will see 3·4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "answer[2] *= right", left: "2", op: "×", right: "4", result: "8" },
            { kind: "calc", label: "then grow right", left: "4", op: "×", right: "3", result: "12" },
            { kind: "array", label: "answer", values: [1, 1, 8, 6], states: { 3: "found", 2: "found" } },
          ],
        },
        {
          title: "i = 1: 1 × 12 = 12, then right = 24",
          body:
            "`answer[1] = 1 × 12 = 12` (the 12 is 3·4), then `right = 12 × 2 = 24` (2·3·4) for the last index.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "answer[1] *= right", left: "1", op: "×", right: "12", result: "12" },
            { kind: "calc", label: "then grow right", left: "12", op: "×", right: "2", result: "24" },
            {
              kind: "array",
              label: "answer",
              values: [1, 12, 8, 6],
              states: { 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "i = 0: 1 × 24 = 24, then right = 24",
          body:
            "`answer[0] = 1 × 24 = 24` - the full suffix product. The final `right = 24 × 1 = 24` is no longer used, but it is what the loop body does.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "answer[0] *= right", left: "1", op: "×", right: "24", result: "24" },
            { kind: "array", label: "answer", values: [24, 12, 8, 6], states: { 0: "found" } },
          ],
        },
        {
          title: "Return [24, 12, 8, 6]",
          body:
            "Two passes over the input and one scalar of extra memory: O(n) time, O(1) extra space (the output array is not counted). This matches the required follow-up and beats the helper-array version.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [24, 12, 8, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[24, 12, 8, 6]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
