import type { Lesson } from "../../lib/types";

export const sortTransformedArray: Lesson = {
  question: 360,
  statement:
    "Given a sorted integer array `nums` and three integers `a`, `b`, `c`, apply the quadratic function `f(x) = a·x² + b·x + c` to every element, and return the transformed values sorted in ascending order.",
  example: {
    input: "nums = [-4,-2,2,4], a = 1, b = 3, c = 5",
    output: "[3,9,15,33]",
    explanation: "f(x) = x² + 3x + 5 turns the array into [9, 3, 15, 33], which sorts to [3, 9, 15, 33].",
  },
  tags: ["Array", "Math", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "transform-then-sort",
      name: "Transform + sort",
      tagline: "Evaluate the quadratic everywhere, then let the library sort it.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for x in nums:",
        "    result.append(a*x*x + b*x + c)",
        "result.sort()",
        "return result",
      ],
      code: `def sort_transformed_array(nums, a, b, c):
    result = []
    for x in nums:
        result.append(a * x * x + b * x + c)
    result.sort()
    return result`,
      steps: [
        {
          title: "Transform first, sort later",
          body:
            "The most literal reading of the problem: evaluate `f(x) = a·x² + b·x + c` for every element, collect the results, then sort.\n\n`nums` is already sorted, but a parabola can scramble that order - so the sort is not optional.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              caption: "sorted input",
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "3" },
                { name: "c", value: "5" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "x = -4 → 9",
          body:
            "Square first: `(-4)² = 16`. The linear term is `3·(-4) = -12`. Add them: `16 - 12 = 4`, then shift by `c`: `4 + 5 = 9`.\n\n9 is appended to the result.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "16", op: "+", right: "−12", result: "4" },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
            { kind: "vars", items: [{ name: "result", value: "[9]" }] },
          ],
        },
        {
          title: "x = -2 → 3",
          body:
            "`(-2)² = 4` and `3·(-2) = -6`, so `4 - 6 = -2`; adding `c` gives `-2 + 5 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "4", op: "+", right: "−6", result: "−2" },
            { kind: "calc", left: "−2", op: "+", right: "5", result: "3" },
            { kind: "vars", items: [{ name: "result", value: "[9, 3]" }] },
          ],
        },
        {
          title: "x = 2 → 15",
          body:
            "`2² = 4`, `3·2 = 6`, so `4 + 6 = 10`; then `10 + 5 = 15`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "4", op: "+", right: "6", result: "10" },
            { kind: "calc", left: "10", op: "+", right: "5", result: "15" },
            { kind: "vars", items: [{ name: "result", value: "[9, 3, 15]" }] },
          ],
        },
        {
          title: "x = 4 → 33",
          body:
            "`4² = 16`, `3·4 = 12`, so `16 + 12 = 28`; then `28 + 5 = 33`.\n\nAll four values are transformed - they are not in order yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "16", op: "+", right: "12", result: "28" },
            { kind: "calc", left: "28", op: "+", right: "5", result: "33" },
            { kind: "vars", items: [{ name: "result", value: "[9, 3, 15, 33]" }] },
          ],
        },
        {
          title: "Sort the four results",
          body:
            "The transformed array `[9, 3, 15, 33]` dips to 3 and rises again - the parabola turned the sorted input into a V-shape. Sorting fixes the order.\n\n`sort()` costs O(n log n); the next approaches avoid it entirely.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "before sort",
              values: [9, 3, 15, 33],
              states: { 1: "active" },
              caption: "3 is the smallest value, but sits second",
            },
            {
              kind: "array",
              label: "after sort",
              values: [3, 9, 15, 33],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return the sorted array",
          body:
            "Every value is transformed and ordered. Correct - but it ignores everything we know about parabolas.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[3, 9, 15, 33]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "merge-around-vertex",
      name: "Merge around the vertex",
      tagline: "The transformed values form a V - split at its turning point and merge two sorted runs.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "vals = [f(x) for x in nums]",
        "if a > 0: split = index of min(vals)",
        "else:     split = index of max(vals)",
        "left  = vals[:split] reversed if a > 0 else vals[:split]",
        "right = vals[split:] if a > 0 else vals[split:] reversed",
        "merge left and right into result",
        "return result",
      ],
      code: `def sort_transformed_array(nums, a, b, c):
    f = lambda x: a * x * x + b * x + c
    vals = [f(x) for x in nums]
    if a > 0:
        split = vals.index(min(vals))
        left, right = vals[:split][::-1], vals[split:]
    else:
        split = vals.index(max(vals))
        left, right = vals[:split], vals[split:][::-1]
    result, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    return result + left[i:] + right[j:]`,
      steps: [
        {
          title: "Transform everything first",
          body:
            "Same four evaluations as before: `[9, 3, 15, 33]`. But now look at the shape - it falls to 3 and then rises: a **V**, because `a = 1 > 0` makes the parabola open upward.\n\nEach side of the V is already sorted: one descending, one ascending.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              caption: "sorted input",
            },
            {
              kind: "array",
              label: "vals",
              values: [9, 3, 15, 33],
              caption: "f applied to each element",
            },
            { kind: "vars", items: [{ name: "a", value: "1" }] },
          ],
        },
        {
          title: "Find the turning point",
          body:
            "Walk the values: `9 → 3` goes down, `3 → 15` turns up. The minimum is `3` at index 1 - that is where the parabola turns on this input.\n\nIf `a` were negative the V would be an upside-down Λ and we would look for the maximum instead.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [9, 3, 15, 33],
              states: { 0: "muted", 1: "found", 2: "visited", 3: "visited" },
              caption: "9 → 3 → 15: direction changes at index 1",
            },
            { kind: "vars", items: [{ name: "split", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Split: left [9], right [3,15,33]",
          body:
            "`vals[:1]` is `[9]` - descending, so reverse it into `[9]`. `vals[1:]` is `[3, 15, 33]` - already ascending.\n\nTwo sorted lists - exactly the setup for a merge.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "left (reversed)", values: [9] },
            { kind: "array", label: "right", values: [3, 15, 33] },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Merge: 9 vs 3 → take 3",
          body:
            "Compare the fronts: `9 > 3`, so 3 is the smaller one. Append it to the result and advance `j`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "array", label: "left", values: [9], pointers: [{ name: "i", index: 0 }] },
            {
              kind: "array",
              label: "right",
              values: [3, 15, 33],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "9", op: ">", right: "3", result: "True" },
            { kind: "array", label: "result", values: [3], states: { 0: "found" } },
          ],
        },
        {
          title: "Merge: 9 vs 15 → take 9",
          body:
            "Now `9 <= 15`, so the left value wins. Append 9 and advance `i` - the left list is exhausted.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [9],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "right",
              values: [3, 15, 33],
              states: { 0: "visited" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "9", op: "<=", right: "15", result: "True" },
            { kind: "array", label: "result", values: [3, 9], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Left empty → append the rest",
          body:
            "The while loop stops because `i == len(left)`. Whatever remains of `right` is already sorted, so splice it on: `[3, 9] + [15, 33]`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "right remainder",
              values: [15, 33],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "answer",
              label: "result",
              value: "[3, 9, 15, 33]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "two-pointers-parabola",
      name: "Two pointers from the ends",
      tagline: "On a parabola the biggest value must sit at an end - peel the larger end off until the array is empty.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "sign = 1 if a > 0 else -1",
        "result = []",
        "left, right = 0, n - 1",
        "while left <= right:",
        "    fl, fr = f(nums[left]), f(nums[right])",
        "    if sign*fl >= sign*fr:",
        "        result.append(fl); left += 1",
        "    else:",
        "        result.append(fr); right -= 1",
        "return result[::-1] if a > 0 else result",
      ],
      code: `def sort_transformed_array(nums, a, b, c):
    f = lambda x: a * x * x + b * x + c
    sign = 1 if a > 0 else -1
    result = []
    left, right = 0, len(nums) - 1
    while left <= right:
        fl, fr = f(nums[left]), f(nums[right])
        if sign * fl >= sign * fr:
            result.append(fl)
            left += 1
        else:
            result.append(fr)
            right -= 1
    return result[::-1] if a > 0 else result`,
      steps: [
        {
          title: "The ends hold the extremes",
          body:
            "For `a > 0` the parabola opens upward, so over the sorted array the transformed values form a V: the **largest** value is at one of the two ends, never in the middle.\n\nSo compare the ends and peel off the larger one. `sign = 1` keeps the comparison as-is; for `a < 0` it would be `-1`, flipping the comparison so we peel the smaller end instead.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "compare ends", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "sign", value: "1" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Compute both ends",
          body:
            "Evaluate f at the two pointer positions: `f(-4) = 16 - 12 + 5 = 9` and `f(4) = 16 + 12 + 5 = 33`.\n\nOnly these two values matter right now.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "f(-4)", left: "16", op: "+", right: "−12", result: "4" },
            { kind: "calc", label: "f(-4)", left: "4", op: "+", right: "5", result: "9" },
            { kind: "calc", label: "f(4)", left: "16", op: "+", right: "12", result: "28" },
            { kind: "calc", label: "f(4)", left: "28", op: "+", right: "5", result: "33" },
          ],
        },
        {
          title: "9 >= 33 is False → take 33",
          body:
            "`sign*fl = 9` and `sign*fr = 33`, so the condition `9 >= 33` is False and the else branch runs: append `fr = 33` and move `right` inward.\n\n33 is the largest value overall. We build the answer from largest to smallest and reverse it at the very end.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              states: { 0: "active", 3: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "9", op: ">=", right: "33", result: "False" },
            { kind: "vars", items: [{ name: "result", value: "[33]" }] },
          ],
        },
        {
          title: "Compute: f(2) = 15",
          body:
            "`left` has not moved, so `fl` is still 9. The new right end is `nums[2] = 2`: `2² + 3·2 + 5 = 4 + 6 + 5 = 15`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              states: { 0: "active", 2: "compare", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "f(2)", left: "4", op: "+", right: "6", result: "10" },
            { kind: "calc", label: "f(2)", left: "10", op: "+", right: "5", result: "15" },
          ],
        },
        {
          title: "9 >= 15 is False → take 15",
          body:
            "`9 >= 15` is False again, so 15 is appended and `right` moves to index 1.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              states: { 0: "active", 2: "found", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "9", op: ">=", right: "15", result: "False" },
            { kind: "vars", items: [{ name: "result", value: "[33, 15]" }] },
          ],
        },
        {
          title: "Compute: f(-2) = 3",
          body:
            "The right end is now `nums[1] = -2`: `4 - 6 + 5 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              states: { 0: "active", 1: "compare", 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "f(-2)", left: "4", op: "+", right: "−6", result: "−2" },
            { kind: "calc", label: "f(-2)", left: "−2", op: "+", right: "5", result: "3" },
          ],
        },
        {
          title: "9 >= 3 is True → take 9",
          body:
            "Now the left end is larger. `9 >= 3` is True, so append `fl = 9` and advance `left` to index 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              states: { 0: "found", 1: "active", 2: "out", 3: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "9", op: ">=", right: "3", result: "True" },
            { kind: "vars", items: [{ name: "result", value: "[33, 15, 9]" }] },
          ],
        },
        {
          title: "Last element: 3 vs 3",
          body:
            "`left == right == 1`, so `fl = fr = 3`. `3 >= 3` is True: append 3 and `left` becomes 2 - the loop ends.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -2, 2, 4],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
              pointers: [{ name: "left = right", index: 1 }],
            },
            { kind: "calc", left: "3", op: ">=", right: "3", result: "True" },
            { kind: "vars", items: [{ name: "result", value: "[33, 15, 9, 3]" }] },
          ],
        },
        {
          title: "Reverse to ascending",
          body:
            "The result was collected from largest to smallest, so one reverse finishes the job: `[3, 9, 15, 33]`.\n\nEach pointer moved at most `n` steps in total - linear time, and only the output array is extra memory.",
          pseudoLine: 10,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Why the end is always the max",
            text: "On a V-shaped sequence the maximum over any window is at one of its ends. Removing an end keeps the rest V-shaped, so the argument repeats every round.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[3, 9, 15, 33]",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
