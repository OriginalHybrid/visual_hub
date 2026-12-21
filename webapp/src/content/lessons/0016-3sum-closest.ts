import type { Lesson } from "../../lib/types";

export const threeSumClosest: Lesson = {
  question: 16,
  statement:
    "Given an integer array `nums` and an integer `target`, find three integers in `nums` whose sum is closest to `target`, and return that sum. Each input has exactly one answer.",
  example: {
    input: "nums = [-1, 2, 1, -4], target = 1",
    output: "2",
    explanation: "The closest sum is -1 + 2 + 1 = 2, which is 1 away from the target.",
  },
  tags: ["Array", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Try every triple and remember the sum with the smallest distance to target.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = ∞",
        "for i in 0..n-3:",
        "    for j in i+1..n-2:",
        "        for k in j+1..n-1:",
        "            total = nums[i] + nums[j] + nums[k]",
        "            if |total - target| < |best - target|:",
        "                best = total",
        "return best",
      ],
      code: `def three_sum_closest(nums, target):
    best = float("inf")
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            for k in range(j + 1, len(nums)):
                total = nums[i] + nums[j] + nums[k]
                if abs(total - target) < abs(best - target):
                    best = total
    return best`,
      steps: [
        {
          title: "Every triple, one by one",
          body:
            "Three nested loops choose indexes `i < j < k`, so every unordered triple is examined exactly once. With `n = 4` that is C(4,3) = **4 triples**.\n\n`best` starts at infinity so the very first sum always becomes the champion.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, -4],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "1" },
                { name: "best", value: "∞" },
                { name: "triples", value: "4" },
              ],
            },
          ],
        },
        {
          title: "First triple: -1 + 2 + 1",
          body:
            "Add the three highlighted values - nothing is compared yet.\n\n`-1 + 2 + 1 = 2`. The only question afterwards is how far 2 sits from `target = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, -4],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "i + j + k", tone: "amber" }],
            },
            { kind: "calc", left: "-1 + 2", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "|2 - 1| = 1 beats ∞",
          body:
            "Distance to the target is the absolute difference. Compute `2 - 1 = 1` first.\n\n`1 < ∞` is true, so the condition succeeds and `best` becomes 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, -4],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted" },
            },
            { kind: "calc", label: "total - target", left: "2", op: "-", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "|diff|", value: "1" },
                { name: "|best - target|", value: "∞" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Second triple: -1 + 2 + (-4)",
          body:
            "`k` advances to 3 while `i` and `j` stay put.\n\n`-1 + 2 + (-4) = -3` - again, just the sum, no verdict yet.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, -4],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-1 + 2", op: "+", right: "(-4)", result: "-3" },
          ],
        },
        {
          title: "|-3 - 1| = 4 does not beat 1",
          body:
            "`-3 - 1 = -4`, so the distance is 4.\n\n`4 < 1` is false - the update line is skipped and `best` stays 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, -4],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "compare" },
            },
            { kind: "calc", label: "total - target", left: "-3", op: "-", right: "1", result: "-4" },
            {
              kind: "vars",
              items: [
                { name: "|diff|", value: "4" },
                { name: "|best - target|", value: "1" },
                { name: "update?", value: "no", state: "muted" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Third triple: -1 + 1 + (-4)",
          body:
            "`j` advances to 2, `k` stays at 3.\n\n`-1 + 1 + (-4) = -4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, -4],
              states: { 0: "active", 1: "muted", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "-1 + 1", op: "+", right: "(-4)", result: "-4" },
          ],
        },
        {
          title: "|-4 - 1| = 5 does not beat 1",
          body:
            "`-4 - 1 = -5`, distance 5. Worse than the current 1, so `best` remains 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, -4],
              states: { 0: "active", 1: "muted", 2: "compare", 3: "compare" },
            },
            { kind: "calc", label: "total - target", left: "-4", op: "-", right: "1", result: "-5" },
            {
              kind: "vars",
              items: [
                { name: "|diff|", value: "5" },
                { name: "|best - target|", value: "1" },
                { name: "update?", value: "no", state: "muted" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Last triple: 2 + 1 + (-4)",
          body:
            "`i` finally moves to 1, so the remaining indexes are 1, 2, 3.\n\n`2 + 1 + (-4) = -1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, -4],
              states: { 0: "muted", 1: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2 + 1", op: "+", right: "(-4)", result: "-1" },
          ],
        },
        {
          title: "|-1 - 1| = 2 does not beat 1",
          body:
            "`-1 - 1 = -2`, distance 2 - still worse than 1. The fourth and last triple is done.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, -4],
              states: { 0: "muted", 1: "active", 2: "compare", 3: "compare" },
            },
            { kind: "calc", label: "total - target", left: "-1", op: "-", right: "1", result: "-2" },
            {
              kind: "vars",
              items: [
                { name: "|diff|", value: "2" },
                { name: "|best - target|", value: "1" },
                { name: "update?", value: "no", state: "muted" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "All 4 triples were checked and the closest sum is 2, from `-1 + 2 + 1`.\n\nBrute force is exact but slow: with `n = 1000` it would examine 166 million triples.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The cost of re-checking",
            text: "Every triple recomputes its sum from scratch. We need a way to make most triples impossible without looking at them.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 2, 1, -4],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted" },
            },
            { kind: "answer", label: "return", value: "2", sub: "-1 + 2 + 1, one away from target 1" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort once, fix one value, then squeeze two pointers: too small moves left, too big moves right.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "best = ∞",
        "for i in 0..n-3:",
        "    left, right = i + 1, n - 1",
        "    while left < right:",
        "        total = nums[i] + nums[left] + nums[right]",
        "        if |total - target| < |best - target|:",
        "            best = total",
        "        if total < target: left += 1",
        "        elif total > target: right -= 1",
        "        else: return total",
        "return best",
      ],
      code: `def three_sum_closest(nums, target):
    nums.sort()
    best = float("inf")
    for i in range(len(nums) - 2):
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if abs(total - target) < abs(best - target):
                best = total
            if total < target:
                left += 1
            elif total > target:
                right -= 1
            else:
                return total
    return best`,
      steps: [
        {
          title: "Sort first: [-4, -1, 1, 2]",
          body:
            "Sorting is what makes discarding possible: on sorted values, moving `left` right can only increase the sum, and moving `right` left can only decrease it.\n\nFix `i = 0` and start the pointers at `left = 1`, `right = 3`. `best` is still ∞.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "left", index: 1, tone: "mint" },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "1" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Add: -4 + (-1) + 2",
          body:
            "Compute the sum of the three pointed cells before deciding anything.\n\n`-4 + (-1) + 2 = -3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 0: "active", 1: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "left", index: 1, tone: "mint" },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "-1 + 2", tone: "amber" }],
            },
            { kind: "calc", left: "-4 + (-1)", op: "+", right: "2", result: "-3" },
          ],
        },
        {
          title: "New best: |-3 - 1| = 4 < ∞",
          body:
            "Distance to target: `-3 - 1 = -4`, absolute value 4. Since `4 < ∞`, `best` becomes -3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 0: "found", 1: "found", 3: "found", 2: "muted" },
            },
            { kind: "calc", label: "total - target", left: "-3", op: "-", right: "1", result: "-4" },
            {
              kind: "vars",
              items: [
                { name: "|diff|", value: "4" },
                { name: "|best - target|", value: "∞" },
                { name: "best", value: "-3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "-3 < 1 → move left inward",
          body:
            "The sum is below the target. `right` already sits on the largest remaining value, so the only way to grow the sum is to move `left` right.\n\n`left` goes from 1 to 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 0: "active", 1: "out", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "left", index: 2, tone: "mint" },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "-3",
              op: "<",
              right: "1",
              result: "True",
              verdict: "too-small",
              verdictText: "sum too small → left += 1",
            },
          ],
        },
        {
          title: "Add: -4 + 1 + 2",
          body:
            "With `left = 2` and `right = 3`: `-4 + 1 + 2 = -1`.\n\nAgain, compute first.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 0: "active", 1: "out", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "left", index: 2, tone: "mint" },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "1 + 2", tone: "amber" }],
            },
            { kind: "calc", left: "-4 + 1", op: "+", right: "2", result: "-1" },
          ],
        },
        {
          title: "|-1 - 1| = 2 < 4 → best = -1",
          body:
            "`-1 - 1 = -2`, distance 2. That beats the stored 4, so `best` improves to -1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 0: "found", 2: "found", 3: "found", 1: "out" },
            },
            { kind: "calc", label: "total - target", left: "-1", op: "-", right: "1", result: "-2" },
            {
              kind: "vars",
              items: [
                { name: "|diff|", value: "2" },
                { name: "|best - target|", value: "4" },
                { name: "best", value: "-1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "-1 < 1 → left becomes 3",
          body:
            "Still too small, so `left` moves to 3. Now `left == right` and the `while` loop stops - no more pairs for `i = 0`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 0: "active", 1: "out", 2: "out", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "left", index: 3, tone: "mint" },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "-1",
              op: "<",
              right: "1",
              result: "True",
              verdict: "too-small",
              verdictText: "left = right → while ends",
            },
          ],
        },
        {
          title: "i = 1 · reset left and right",
          body:
            "The outer loop takes the next fixed value: `i = 1` (value -1), with `left = 2` and `right = 3`.\n\n`best = -1` carries over.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 1: "active", 2: "compare", 3: "compare", 0: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "left", index: 2, tone: "mint" },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "-1" }] },
          ],
        },
        {
          title: "Add: -1 + 1 + 2",
          body:
            "`-1 + 1 + 2 = 2`.\n\nNow the sum is above the target - the opposite situation from before.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 1: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "left", index: 2, tone: "mint" },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "1 + 2", tone: "amber" }],
            },
            { kind: "calc", left: "-1 + 1", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "|2 - 1| = 1 < 2 → best = 2",
          body:
            "`2 - 1 = 1`, distance 1 - better than the stored 2. `best` becomes 2, which happens to be the exact answer of the example.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 1: "found", 2: "found", 3: "found", 0: "muted" },
            },
            { kind: "calc", label: "total - target", left: "2", op: "-", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "|diff|", value: "1" },
                { name: "|best - target|", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "2 > 1 → right moves to 2",
          body:
            "The sum is too big, so shrink it by moving `right` left: `right = 2`, which equals `left` - the `while` ends.\n\n`i` has reached its last value (`range(n - 2)` stops at 1), so the outer loop ends too.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 2: "compare", 3: "out", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "left", index: 2, tone: "mint" },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "sum too big → right -= 1",
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The two pointers only ever move inward, so each `i` costs at most n sums instead of n² triples: O(n²) total, O(1) extra space.\n\nIf a sum ever equals the target exactly, the `else` branch returns it immediately - it cannot be beaten.",
          pseudoLine: 12,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Why discarding is safe",
            text: "After sorting, if the sum is too small then every pair using this left and a smaller right is even smaller - moving left is the only way to improve.",
          },
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [-4, -1, 1, 2],
              states: { 1: "found", 2: "found", 3: "found", 0: "muted" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(1) space after the sort" },
          ],
        },
      ],
    },
  ],
};
