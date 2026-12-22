import type { Lesson } from "../../lib/types";

export const sumOfAbsoluteDifferencesInASortedArray: Lesson = {
  question: 1685,
  statement:
    "Given an integer array `nums` sorted in **non-decreasing** order, build `result` where `result[i]` is the sum of `|nums[i] - nums[j]|` over every index `j`. Return `result`.",
  example: {
    input: "nums = [2, 3, 5]",
    output: "[4, 3, 5]",
    explanation:
      "For 2: |2-2| + |2-3| + |2-5| = 0 + 1 + 3 = 4. For 3: 1 + 0 + 2 = 3. For 5: 3 + 2 + 0 = 5.",
  },
  tags: ["Array", "Math", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every i, add up the distance to every j. Nothing reused.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for i in range(n):",
        "    total = 0",
        "    for j in range(n):",
        "        total += abs(nums[i] - nums[j])",
        "    result.append(total)",
        "return result",
      ],
      code: `def sum_abs_diffs(nums):
    result = []
    for i in range(len(nums)):
        total = 0
        for j in range(len(nums)):
            total += abs(nums[i] - nums[j])
        result.append(total)
    return result`,
      steps: [
        {
          title: "Pin i = 0",
          body:
            "`result` will get one entry per index. Start with `i = 0` and, for this row, compare `nums[0] = 2` against every `j`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "total = 0 for this row",
          body:
            "Each row starts its running sum from 0. The next three steps add the three distances into it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "j = 0: |2 − 2| = 0",
          body:
            "Compare 2 with itself: the distance is 0. It still gets added - `total = 0 + 0 = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", label: "|nums[0] − nums[0]|", left: "2", op: "−", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "j = 1: |2 − 3| = 1",
          body:
            "Now `j = 1`. The distance between 2 and 3 is 1, so the running sum becomes `0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "|2 − 3|", tone: "amber" }],
            },
            { kind: "calc", label: "|nums[0] − nums[1]|", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "j = 2: |2 − 5| = 3",
          body:
            "Last j for this row: `|2 - 5| = 3`, so `total = 1 + 3 = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "|2 − 5|", tone: "amber" }],
            },
            { kind: "calc", label: "|nums[0] − nums[2]|", left: "5", op: "−", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "Store result[0] = 4",
          body:
            "The inner loop is done, so append the row sum: `result = [4]`. Then `i` moves to 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [4],
              states: { 0: "found" },
            },
            { kind: "array", label: "nums", values: [2, 3, 5], pointers: [{ name: "i", index: 1 }] },
          ],
        },
        {
          title: "i = 1: 1 + 0 + 2 = 3",
          body:
            "For 3 the three distances are `|3-2| = 1`, `|3-3| = 0` and `|3-5| = 2` - the row sum is 3.\n\nAppend it: `result = [4, 3]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              label: "distances",
              items: [
                { name: "|3 − 2|", value: "1" },
                { name: "|3 − 3|", value: "0" },
                { name: "|3 − 5|", value: "2" },
              ],
            },
            { kind: "calc", label: "total", left: "1 + 0", op: "+", right: "2", result: "3" },
            { kind: "array", label: "result", values: [4, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 2: 3 + 2 + 0 = 5",
          body:
            "For 5 the distances are 3, 2 and 0 - the row sum is 5.\n\nAppend it: `result = [4, 3, 5]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "compare", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              label: "distances",
              items: [
                { name: "|5 − 2|", value: "3" },
                { name: "|5 − 3|", value: "2" },
                { name: "|5 − 5|", value: "0" },
              ],
            },
            { kind: "calc", label: "total", left: "3 + 2", op: "+", right: "0", result: "5" },
            { kind: "array", label: "result", values: [4, 3, 5], states: { 2: "found" } },
          ],
        },
        {
          title: "Return [4, 3, 5]",
          body:
            "Every index got its row sum. But each row touched all `n` elements, so this is O(n²) - fine for small inputs, slow for big ones.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "result", values: [4, 3, 5], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[4, 3, 5]", sub: "one row sum per index" },
          ],
        },
      ],
    },
    {
      id: "prefix-array",
      name: "Prefix sums",
      tagline: "Precompute running totals once, then each row is a formula instead of a loop.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "prefix = [0] * (n + 1)          # prefix[i] = sum(nums[:i])",
        "for i, num in enumerate(nums):",
        "    prefix[i + 1] = prefix[i] + num",
        "total = prefix[n]",
        "result = []",
        "for i, num in enumerate(nums):",
        "    left = i * num - prefix[i]",
        "    right = (total - prefix[i + 1]) - (n - 1 - i) * num",
        "    result.append(left + right)",
        "return result",
      ],
      code: `def sum_abs_diffs(nums):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, num in enumerate(nums):
        prefix[i + 1] = prefix[i] + num
    total = prefix[n]
    result = []
    for i, num in enumerate(nums):
        left = i * num - prefix[i]
        right = (total - prefix[i + 1]) - (n - 1 - i) * num
        result.append(left + right)
    return result`,
      steps: [
        {
          title: "prefix = [0, 0, 0, 0]",
          body:
            "`prefix[i]` will hold the sum of the first `i` numbers, so `prefix[0]` is always 0 and the array has `n + 1` slots.\n\nFill it left to right.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3],
              caption: "prefix[i] = sum of the first i numbers",
            },
          ],
        },
        {
          title: "prefix[1] = 0 + 2 = 2",
          body:
            "Add the first number: `prefix[1] = prefix[0] + 2 = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 0, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "prefix[2] = 2 + 3 = 5",
          body:
            "`prefix[2] = prefix[1] + 3 = 5` - the sum of the first two numbers.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "prefix[3] = 5 + 5 = 10",
          body:
            "One more: `prefix[3] = 5 + 5 = 10`. The table is complete.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 10],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "5", op: "+", right: "5", result: "10" },
          ],
        },
        {
          title: "total = prefix[3] = 10",
          body:
            "The last slot is the sum of the whole array - keep it as `total`. Every right-side sum will be derived from it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "total", value: "10" }] },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 10],
              indexLabels: [0, 1, 2, 3],
              states: { 3: "found" },
            },
          ],
        },
        {
          title: "i = 0: left = 0·2 − 0 = 0",
          body:
            "Everything before index 0 sums to `prefix[0] = 0`, and there are 0 elements before it - so `left = 0·2 - 0 = 0`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 10],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "prefix[i]", index: 0 }],
            },
            { kind: "calc", label: "left", left: "0 × 2", op: "−", right: "0", result: "0" },
          ],
        },
        {
          title: "i = 0: right = (10 − 2) − 2·2 = 4",
          body:
            "Elements after index 0 sum to `total - prefix[1] = 10 - 2 = 8`, and there are `n - 1 - i = 2` of them. Each is larger than 2, so subtract `2·2 = 4` from their sum: `8 - 4 = 4`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 2, 5, 10],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "prefix[i+1]", index: 1 }],
            },
            { kind: "calc", label: "right", left: "8", op: "−", right: "2 × 2", result: "4" },
          ],
        },
        {
          title: "i = 0: append 0 + 4 = 4",
          body:
            "`left + right = 0 + 4 = 4`, which is exactly the row sum the brute force computed with three additions.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            { kind: "array", label: "result", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "Repeat for i = 1 and i = 2",
          body:
            "i = 1: `left = 1·3 - 2 = 1`, `right = (10 - 5) - 1·3 = 2` → 3.\n\ni = 2: `left = 2·5 - 5 = 5`, `right = (10 - 10) - 0·5 = 0` → 5.\n\nSame formula, new numbers - no inner loop needed.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [4, 3, 5],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i=1: left, right", value: "1, 2" },
                { name: "i=2: left, right", value: "5, 0" },
              ],
            },
          ],
        },
        {
          title: "Return [4, 3, 5]",
          body:
            "Two linear passes - one to build `prefix`, one to fill `result`. O(n) time, but the prefix table costs O(n) space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "array", label: "result", values: [4, 3, 5], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[4, 3, 5]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "running-prefix-suffix",
      name: "Running prefix & suffix",
      tagline: "Keep the left sum in one variable and derive the right sum from the total - O(1) extra space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(nums)",
        "left_sum = 0",
        "result = []",
        "for i, num in enumerate(nums):",
        "    right_sum = total - left_sum - num",
        "    left = i * num - left_sum",
        "    right = right_sum - (n - 1 - i) * num",
        "    result.append(left + right)",
        "    left_sum += num",
        "return result",
      ],
      code: `def sum_abs_diffs(nums):
    n = len(nums)
    total = sum(nums)
    left_sum = 0
    result = []
    for i, num in enumerate(nums):
        right_sum = total - left_sum - num
        left = i * num - left_sum
        right = right_sum - (n - 1 - i) * num
        result.append(left + right)
        left_sum += num
    return result`,
      steps: [
        {
          title: "total = 2 + 3 + 5 = 10",
          body:
            "Sum the array once. With the total in hand, the sum of everything to the right of `i` is just `total - left_sum - num`.\n\nThat is why no prefix array is needed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
            },
            { kind: "vars", items: [{ name: "total", value: "10" }] },
          ],
        },
        {
          title: "left_sum = 0, result = []",
          body:
            "`left_sum` is the sum of everything already passed - at the start that is 0. `result` starts empty.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "left_sum", value: "0" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "i = 0: right_sum = 10 − 0 − 2 = 8",
          body:
            "The right side of index 0 is everything except 2: `10 - 0 - 2 = 8`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "left_sum", value: "0" }, { name: "total", value: "10" }] },
            { kind: "calc", label: "right_sum", left: "10 − 0", op: "−", right: "2", result: "8" },
          ],
        },
        {
          title: "i = 0: left = 0·2 − 0 = 0",
          body:
            "The 0 numbers to the left are all ≤ 2, so their contribution is `0·2 - left_sum = 0`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "left", left: "0 × 2", op: "−", right: "0", result: "0" },
          ],
        },
        {
          title: "i = 0: right = 8 − 2·2 = 4",
          body:
            "There are `n - 1 - i = 2` numbers to the right and each is ≥ 2, so `right = 8 - 2·2 = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "right", left: "8", op: "−", right: "2 × 2", result: "4" },
          ],
        },
        {
          title: "i = 0: append 0 + 4 = 4",
          body:
            "`result[0] = left + right = 4`. Then `left_sum` grows by 2, ready for the next index.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            { kind: "array", label: "result", values: [4], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1: left_sum is 2, right_sum = 5",
          body:
            "`left_sum` is now 2 (it absorbed `nums[0]`). The right side of index 1 is `10 - 2 - 3 = 5`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "left_sum", value: "2" }, { name: "total", value: "10" }] },
            { kind: "calc", label: "right_sum", left: "10 − 2", op: "−", right: "3", result: "5" },
          ],
        },
        {
          title: "i = 1: left = 1·3 − 2 = 1",
          body:
            "One number sits to the left: `1·3 - 2 = 1`. Check it by hand: `|3 - 2| = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "left", left: "1 × 3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "i = 1: right = 5 − 1·3 = 2",
          body:
            "One number sits to the right: `5 - 1·3 = 2`. Check: `|3 - 5| = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "right", left: "5", op: "−", right: "1 × 3", result: "2" },
          ],
        },
        {
          title: "i = 1: append 1 + 2 = 3",
          body:
            "`result[1] = 3`. `left_sum` becomes `2 + 3 = 5`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "array", label: "result", values: [4, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 2: append 5 + 0 = 5",
          body:
            "For the last index: `right_sum = 10 - 5 - 5 = 0`, `left = 2·5 - 5 = 5`, `right = 0 - 0·5 = 0`.\n\nAppend `5 + 0 = 5`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "left_sum", value: "5" }, { name: "right_sum", value: "0" }, { name: "left", value: "5" }, { name: "right", value: "0" }] },
            { kind: "calc", left: "5", op: "+", right: "0", result: "5" },
            { kind: "array", label: "result", values: [4, 3, 5], states: { 2: "found" } },
          ],
        },
        {
          title: "Return [4, 3, 5]",
          body:
            "One pass, a handful of scalars, O(n) time and O(1) extra space - the optimal solution.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "array", label: "result", values: [4, 3, 5], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[4, 3, 5]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
