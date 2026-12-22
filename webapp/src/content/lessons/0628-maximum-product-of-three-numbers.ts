import type { Lesson } from "../../lib/types";

export const maximumProductOfThreeNumbers: Lesson = {
  question: 628,
  statement:
    "Given an integer array `nums`, find three numbers whose product is maximum and return that maximum product. The three numbers are three different elements, and the array can contain negative values.",
  example: {
    input: "nums = [1, 2, 3]",
    output: "6",
    explanation: "The only triple is 1 × 2 × 3 = 6. With negatives, e.g. [-4, -3, -2, 60], the answer is 720.",
  },
  tags: ["Array", "Math", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every triple of positions, multiply, and keep the biggest product.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = -inf",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        for k in j+1..n-1:",
        "            product = nums[i] * nums[j] * nums[k]",
        "            best = max(best, product)",
        "return best",
      ],
      code: `def maximum_product(nums):
    best = float("-inf")
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            for k in range(j + 1, len(nums)):
                product = nums[i] * nums[j] * nums[k]
                best = max(best, product)
    return best`,
      steps: [
        {
          title: "Three nested loops, i < j < k",
          body:
            "Each loop picks one position, and the strict inequalities guarantee three **different** elements. Every triple gets multiplied and fed to `best`.\n\nWith `n = 3` there is exactly one triple: (0, 1, 2). With n = 10 there are already 120 - the count grows cubically.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "−inf" }, { name: "triples", value: "1" }] },
          ],
        },
        {
          title: "Multiply the first two: 1 × 2 = 2",
          body:
            "Compute the product in pieces so nothing is hidden: first `nums[0] * nums[1] = 1 * 2 = 2`.\n\nThe third factor is applied next.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "Finish it: 2 × 3 = 6",
          body:
            "Multiply by the third element: `2 * 3 = 6`. The full product for this triple is 6.\n\nOnly now is there something to compare against `best`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "product", value: "6", state: "active" }] },
          ],
        },
        {
          title: "best = max(−inf, 6) = 6",
          body:
            "The first triple always wins against `-inf`: `best = 6`. Every later triple would have to beat 6.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "muted" },
              ],
            },
            { kind: "calc", left: "−inf", op: "max", right: "6", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "found" }] },
          ],
        },
        {
          title: "No more triples",
          body:
            "`k` is already at the last index, so it has no next value. `j` then advances - but there is no `k` after it. Finally `i` advances - and both inner loops are empty.\n\nExactly one triple was checked. That is why the loop structure, not the multiplication, is the expensive part.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "Cubic is too slow",
            text: "For n = 10,000 the triple loop performs about 1.7 × 10¹¹ multiplications. The next two approaches need a sort - or a single pass.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "triples checked", value: "1" }] },
          ],
        },
        {
          title: "Return 6",
          body: "The loop ends and `best` is returned: 6.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "the only triple, 1 × 2 × 3" }],
        },
      ],
    },
    {
      id: "sort-two-candidates",
      name: "Sort, then two candidates",
      tagline: "After sorting, the answer is either the three largest values or the two smallest times the largest.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "a = nums[-1] * nums[-2] * nums[-3]",
        "b = nums[0] * nums[1] * nums[-1]",
        "return max(a, b)",
      ],
      code: `def maximum_product(nums):
    nums.sort()
    a = nums[-1] * nums[-2] * nums[-3]
    b = nums[0] * nums[1] * nums[-1]
    return max(a, b)`,
      steps: [
        {
          title: "Sort: [1, 2, 3]",
          body:
            "Sorting puts the smallest values on the left and the largest on the right. Then the best triple must be built from the extremes - there are only two shapes worth testing.\n\nEither the **three largest** values, or the **two smallest** (both very negative) times the largest: two negatives multiply to a positive.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "ascending order",
            },
            {
              kind: "vars",
              items: [
                { name: "A", value: "three largest" },
                { name: "B", value: "two smallest × largest" },
              ],
            },
          ],
        },
        {
          title: "Candidate A: 3 × 2 = 6",
          body:
            "Start with the three largest: `nums[-1] * nums[-2] = 3 * 2 = 6`.\n\nThe last factor is `nums[-3]`, computed next.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 1: "active", 2: "compare" },
            },
            { kind: "calc", left: "3", op: "×", right: "2", result: "6" },
          ],
        },
        {
          title: "Finish A: 6 × 1 = 6",
          body: "`6 * 1 = 6`, so candidate A is 6.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "calc", left: "6", op: "×", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "a", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Candidate B: 1 × 2 = 2",
          body:
            "Now the other shape: the two smallest values, `nums[0] * nums[1] = 1 * 2 = 2`.\n\nWith all-positive input this looks pointless - but watch what it does when negatives appear.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "Finish B: 2 × 3 = 6",
          body: "`2 * 3 = 6`. Candidate B is also 6 - a tie.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "b", value: "6", state: "found" }] },
          ],
        },
        {
          title: "max(6, 6) = 6",
          body:
            "Take the larger candidate. Both are 6 here, so the answer is 6.\n\nSorting costs O(n log n); the candidate check is constant work.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "6", op: "max", right: "6", result: "6" },
            { kind: "vars", items: [{ name: "a", value: "6" }, { name: "b", value: "6" }, { name: "answer", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Why B exists: [-4, -3, -2, 60]",
          body:
            "Sorted, this is `[-4, -3, -2, 60]`. Candidate A uses the three largest: `60 * (-2) * (-3) = 360`. Candidate B uses the two smallest and the largest: `(-4) * (-3) * 60 = 720`.\n\nB wins by 360 - the two most negative values multiply into a huge positive. A solution that only checked the three largest would return the wrong answer.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Two negatives make a positive",
            text: "That is the only reason the min pair matters. With zero or one negative in the array, B can never beat A.",
          },
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -3, -2, 60],
              states: { 0: "found", 1: "found", 2: "muted", 3: "active" },
            },
            { kind: "calc", label: "A", left: "60 × (−2)", op: "×", right: "(−3)", result: "360" },
            { kind: "calc", label: "B", left: "(−4) × (−3)", op: "×", right: "60", result: "720", verdict: "match", verdictText: "B wins" },
          ],
        },
        {
          title: "Return 6",
          body: "For `[1, 2, 3]` the returned value is 6.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n log n) time · two candidates" }],
        },
      ],
    },
    {
      id: "top-three-bottom-two",
      name: "Track top three and bottom two",
      tagline: "One pass keeps the three largest and two smallest values, then evaluates the same two candidates.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "min1 = min2 = inf",
        "max1 = max2 = max3 = -inf",
        "for n in nums:",
        "    if n <= min1: min2, min1 = min1, n",
        "    elif n <= min2: min2 = n",
        "    if n >= max1: max3, max2, max1 = max2, max1, n",
        "    elif n >= max2: max3, max2 = max2, n",
        "    elif n >= max3: max3 = n",
        "return max(min1 * min2 * max1, max1 * max2 * max3)",
      ],
      code: `def maximum_product(nums):
    min1 = min2 = float("inf")
    max1 = max2 = max3 = float("-inf")
    for n in nums:
        if n <= min1:
            min2, min1 = min1, n
        elif n <= min2:
            min2 = n
        if n >= max1:
            max3, max2, max1 = max2, max1, n
        elif n >= max2:
            max3, max2 = max2, n
        elif n >= max3:
            max3 = n
    return max(min1 * min2 * max1, max1 * max2 * max3)`,
      steps: [
        {
          title: "Five slots, no sorting",
          body:
            "Sorting only matters because of the extremes. So keep them by hand: `min1, min2` for the two smallest and `max1, max2, max3` for the three largest seen so far.\n\nThey start at infinity and minus infinity, so the first value always fits.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "min1", value: "∞" },
                { name: "min2", value: "∞" },
                { name: "max1", value: "−∞" },
                { name: "max2", value: "−∞" },
                { name: "max3", value: "−∞" },
              ],
            },
          ],
        },
        {
          title: "n = 1: fills the min slots",
          body:
            "Compare first: `1 ≤ ∞` is true, so the smallest slot shifts - the old `min1` (∞) falls to `min2` and 1 becomes `min1`.\n\nDecision only after the comparison: `min2 = ∞`, `min1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "active" } },
            { kind: "calc", left: "1", op: "≤", right: "∞", result: "yes" },
            { kind: "vars", items: [{ name: "min1", value: "1", state: "found" }, { name: "min2", value: "∞" }] },
          ],
        },
        {
          title: "n = 1: fills the max slots too",
          body:
            "`1 ≥ −∞` is true, so all three max slots shift down: `max3 = −∞`, `max2 = −∞`, `max1 = 1`.\n\nAfter one value the state is trivial - the interesting part is how values move the slots.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 0: "active" } },
            { kind: "calc", left: "1", op: "≥", right: "−∞", result: "yes" },
            {
              kind: "vars",
              items: [
                { name: "max1", value: "1", state: "found" },
                { name: "max2", value: "−∞" },
                { name: "max3", value: "−∞" },
              ],
            },
          ],
        },
        {
          title: "n = 2: min2 = 2",
          body:
            "`2 ≤ 1` is false, so the first branch is skipped. Then `2 ≤ ∞` is true: `min2 = 2`.\n\nThe `elif` matters - a value only needs to land in one slot.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 1: "active" } },
            { kind: "calc", left: "2", op: "≤", right: "1", result: "no" },
            { kind: "calc", left: "2", op: "≤", right: "∞", result: "yes" },
            { kind: "vars", items: [{ name: "min1", value: "1" }, { name: "min2", value: "2", state: "found" }] },
          ],
        },
        {
          title: "n = 2: max1 = 2, max2 = 1",
          body:
            "`2 ≥ 1` is true, so the max slots shift: `max3 = max2 = −∞`, `max2 = max1 = 1`, `max1 = 2`.\n\nThis is an insertion into a sorted trio - exactly what sorting would do, but only for one value.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 1: "active" } },
            { kind: "calc", left: "2", op: "≥", right: "1", result: "yes" },
            {
              kind: "vars",
              items: [
                { name: "max1", value: "2", state: "found" },
                { name: "max2", value: "1" },
                { name: "max3", value: "−∞" },
              ],
            },
          ],
        },
        {
          title: "n = 3: the min slots stay",
          body:
            "`3 ≤ 1` false, then `3 ≤ 2` false - both min slots already hold smaller values.\n\nNo update on this side.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 2: "active" } },
            { kind: "calc", left: "3", op: "≤", right: "1", result: "no" },
            { kind: "calc", left: "3", op: "≤", right: "2", result: "no" },
            { kind: "vars", items: [{ name: "min1", value: "1" }, { name: "min2", value: "2" }] },
          ],
        },
        {
          title: "n = 3: max1 = 3",
          body:
            "`3 ≥ 2` is true: `max3 = 1`, `max2 = 2`, `max1 = 3`.\n\nAll five slots are now correct for the whole array: `min1=1, min2=2, max1=3, max2=2, max3=1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 2: "active" } },
            { kind: "calc", left: "3", op: "≥", right: "2", result: "yes" },
            {
              kind: "vars",
              items: [
                { name: "max1", value: "3", state: "found" },
                { name: "max2", value: "2" },
                { name: "max3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Evaluate both candidates",
          body:
            "Same formula as the sorted approach, now on tracked values: `min1 * min2 * max1 = 1 * 2 * 3 = 6` and `max1 * max2 * max3 = 3 * 2 * 1 = 6`.\n\n`max(6, 6) = 6`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "B", left: "1 × 2", op: "×", right: "3", result: "6" },
            { kind: "calc", label: "A", left: "3 × 2", op: "×", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "answer", value: "max(6, 6) = 6", state: "found" }] },
          ],
        },
        {
          title: "Check a case with negatives",
          body:
            "Run the same five-slot tracking on `[-4, -3, -2, 60]`: `min1 = -4`, `min2 = -3`, `max1 = 60`, `max2 = -2`, `max3 = -3`.\n\nA = 60 × (−2) × (−3) = 360, B = (−4) × (−3) × 60 = 720. The min pair wins again.",
          pseudoLine: 9,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "One pass, constant memory",
            text: "No sort, no extra array - each value is compared against at most five slots, so the whole scan is O(n) time and O(1) space.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -3, -2, 60],
              states: { 0: "found", 1: "found", 2: "muted", 3: "active" },
            },
            { kind: "calc", label: "A", left: "60 × (−2)", op: "×", right: "(−3)", result: "360" },
            { kind: "calc", label: "B", left: "(−4) × (−3)", op: "×", right: "60", result: "720", verdict: "match", verdictText: "B wins" },
          ],
        },
        {
          title: "Return 6",
          body:
            "For `[1, 2, 3]` the answer is 6 - computed without ever sorting, in a single pass.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
