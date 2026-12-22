import type { Lesson } from "../../lib/types";

export const maximumProductDifference: Lesson = {
  question: 1913,
  statement:
    "The product difference between two pairs `(a, b)` and `(c, d)` is `(a * b) - (c * d)`. Given `nums`, pick four **distinct** indices `w, x, y, z` that maximize `(nums[w] * nums[x]) - (nums[y] * nums[z])`, and return that maximum.",
  example: {
    input: "nums = [5, 6, 2, 7, 4]",
    output: "34",
    explanation:
      "Use (7, 6) for the positive pair and (2, 4) for the negative one: (7 * 6) - (2 * 4) = 42 - 8 = 34.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every pair of disjoint pairs and keep the best difference.",
      time: "O(n⁴)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for w in range(n):",
        "    for x in range(w + 1, n):",
        "        for y in range(n):",
        "            for z in range(y + 1, n):",
        "                if w, x, y, z are all distinct:",
        "                    best = max(best, nums[w]*nums[x] - nums[y]*nums[z])",
        "return best",
      ],
      code: `def max_product_difference(nums):
    best = 0
    n = len(nums)
    for w in range(n):
        for x in range(w + 1, n):
            for y in range(n):
                for z in range(y + 1, n):
                    if len({w, x, y, z}) == 4:
                        best = max(best, nums[w] * nums[x] - nums[y] * nums[z])
    return best`,
      steps: [
        {
          title: "Four loops, one filter",
          body:
            "The difference needs two disjoint pairs: a positive pair `(w, x)` and a negative pair `(y, z)`. The four loops enumerate every combination of indices, and the `if` keeps only sets with four distinct values.\n\nWith `n = 5` there are 10 pairs for `(w, x)` and 10 for `(y, z)` - 100 combinations to inspect. That count grows like n⁴.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "w", index: 0 },
                { name: "x", index: 1 },
                { name: "y", index: 2, tone: "mint" },
                { name: "z", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "n", value: "5" },
              ],
            },
          ],
        },
        {
          title: "First accepted quadruple: 5×6 − 2×7",
          body:
            "`(w, x) = (0, 1)` fixes 5 and 6. Then `y` and `z` walk forward until `(2, 3)` passes the distinctness filter: `{0, 1, 2, 3}` has four elements.\n\nCompute the difference: 5×6 = 30 and 2×7 = 14, so 30 − 14 = 16. It beats `best = 0`, so `best` becomes 16.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 0: "found", 1: "found", 2: "active", 3: "active" },
              pointers: [
                { name: "w", index: 0, tone: "mint" },
                { name: "x", index: 1, tone: "mint" },
                { name: "y", index: 2 },
                { name: "z", index: 3 },
              ],
              connectors: [{ from: 0, to: 1, label: "positive", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5×6",
              op: "−",
              right: "2×7",
              result: "16",
              verdict: "match",
              verdictText: "new best = 16",
            },
            { kind: "vars", items: [{ name: "best", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Next negative pair: 2×4",
          body:
            "Keeping the same positive pair, `z` advances: `(y, z) = (2, 4)` multiplies 2 by 4.\n\n30 − 8 = 22 beats 16, so `best` grows again.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 0: "found", 1: "found", 2: "active", 4: "active" },
              pointers: [
                { name: "w", index: 0, tone: "mint" },
                { name: "x", index: 1, tone: "mint" },
                { name: "y", index: 2 },
                { name: "z", index: 4 },
              ],
            },
            {
              kind: "calc",
              left: "5×6",
              op: "−",
              right: "2×4",
              result: "22",
              verdict: "match",
              verdictText: "new best = 22",
            },
            { kind: "vars", items: [{ name: "best", value: "22", state: "found" }] },
          ],
        },
        {
          title: "Bigger positive pair: 5×7",
          body:
            "Eventually the outer loops move to `(w, x) = (0, 3)`: 5×7 = 35. Its first disjoint negative pair is `(1, 2)`.\n\n35 − 12 = 23 beats 22, so `best` becomes 23.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 0: "found", 1: "active", 2: "active", 3: "found" },
              pointers: [
                { name: "w", index: 0, tone: "mint" },
                { name: "x", index: 3, tone: "mint" },
                { name: "y", index: 1 },
                { name: "z", index: 2 },
              ],
            },
            {
              kind: "calc",
              left: "5×7",
              op: "−",
              right: "6×2",
              result: "23",
              verdict: "match",
              verdictText: "new best = 23",
            },
            { kind: "vars", items: [{ name: "best", value: "23", state: "found" }] },
          ],
        },
        {
          title: "(0, 3) with (2, 4): 27",
          body:
            "Same positive pair, next negative pair: 2×4 = 8, so 35 − 8 = 27 - another new best.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 0: "found", 2: "active", 3: "found", 4: "active" },
              pointers: [
                { name: "w", index: 0, tone: "mint" },
                { name: "x", index: 3, tone: "mint" },
                { name: "y", index: 2 },
                { name: "z", index: 4 },
              ],
            },
            {
              kind: "calc",
              left: "5×7",
              op: "−",
              right: "2×4",
              result: "27",
              verdict: "match",
              verdictText: "new best = 27",
            },
            { kind: "vars", items: [{ name: "best", value: "27", state: "found" }] },
          ],
        },
        {
          title: "Best of all: 6×7 − 2×4",
          body:
            "`(w, x) = (1, 3)` gives 6×7 = 42. Paired with `(2, 4)`: 42 − 8 = 34.\n\nNo later combination can beat it: 42 is the largest product two values can make, and 8 is the smallest, so this candidate is provably optimal.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 1: "found", 2: "active", 3: "found", 4: "active" },
              pointers: [
                { name: "w", index: 1, tone: "mint" },
                { name: "x", index: 3, tone: "mint" },
                { name: "y", index: 2 },
                { name: "z", index: 4 },
              ],
            },
            {
              kind: "calc",
              left: "6×7",
              op: "−",
              right: "2×4",
              result: "34",
              verdict: "match",
              verdictText: "new best = 34",
            },
            { kind: "vars", items: [{ name: "best", value: "34", state: "found" }] },
          ],
        },
        {
          title: "Return best",
          body:
            "All loops are exhausted and `best = 34` is returned.\n\nBrute force is a correctness baseline, but O(n⁴) is hopeless for n up to 10⁴. The next approaches exploit the shape of the expression instead of enumerating.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "34", sub: "O(n⁴) time · O(1) space" }],
        },
      ],
    },
    {
      id: "sort",
      name: "Sort",
      tagline: "After sorting, the best pairs are simply the two largest and two smallest values.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort nums ascending",
        "largest pair = nums[-2] * nums[-1]",
        "smallest pair = nums[0] * nums[1]",
        "return largest pair - smallest pair",
      ],
      code: `def max_product_difference(nums):
    nums.sort()
    return nums[-1] * nums[-2] - nums[0] * nums[1]`,
      steps: [
        {
          title: "Sort first",
          body:
            "Sorting turns `[5, 6, 2, 7, 4]` into `[2, 4, 5, 6, 7]`: the smallest values sit on the left, the largest on the right.\n\nWhy is that enough? If the positive product uses anything but the two largest values, swapping in a larger value can only increase it. The mirrored argument says the two smallest values minimize the subtracted product.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [2, 4, 5, 6, 7],
              caption: "nums after nums.sort()",
            },
            {
              kind: "vars",
              items: [
                { name: "smallest", value: "2, 4" },
                { name: "largest", value: "6, 7" },
              ],
            },
          ],
        },
        {
          title: "Largest pair: 7 × 6",
          body:
            "The two rightmost values are `nums[-1] = 7` and `nums[-2] = 6`. Their product is the biggest any pair can make.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [2, 4, 5, 6, 7],
              states: { 3: "found", 4: "found" },
              pointers: [
                { name: "nums[-2]", index: 3 },
                { name: "nums[-1]", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "7", op: "×", right: "6", result: "42" },
          ],
        },
        {
          title: "Smallest pair: 2 × 4",
          body:
            "The two leftmost values give the smallest possible product: `nums[0] = 2` and `nums[1] = 4`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sorted nums",
              values: [2, 4, 5, 6, 7],
              states: { 0: "found", 1: "found", 3: "muted", 4: "muted" },
              pointers: [
                { name: "nums[0]", index: 0 },
                { name: "nums[1]", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "4", result: "8" },
          ],
        },
        {
          title: "Subtract: 42 − 8",
          body:
            "The product difference is 42 − 8 = 34.\n\nSorting costs O(n log n); after that the answer is three array reads away. Can we skip the sort entirely?",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "42", op: "−", right: "8", result: "34", verdict: "match", verdictText: "the maximum difference" },
            { kind: "answer", label: "return", value: "34", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass",
      tagline: "Track the two largest and two smallest values as you scan - no sort needed.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "big1 = big2 = 0                  # two largest seen",
        "small1 = small2 = float(\"inf\")   # two smallest seen",
        "for x in nums:",
        "    if x >= big1:",
        "        big1, big2 = x, big1",
        "    elif x > big2:",
        "        big2 = x",
        "    if x <= small1:",
        "        small1, small2 = x, small1",
        "    elif x < small2:",
        "        small2 = x",
        "return big1 * big2 - small1 * small2",
      ],
      code: `def max_product_difference(nums):
    big1 = big2 = 0
    small1 = small2 = float("inf")
    for x in nums:
        if x >= big1:
            big1, big2 = x, big1
        elif x > big2:
            big2 = x
        if x <= small1:
            small1, small2 = x, small1
        elif x < small2:
            small2 = x
    return big1 * big2 - small1 * small2`,
      steps: [
        {
          title: "Four slots, one pass",
          body:
            "Instead of sorting, keep only the four values that matter: the two largest and the two smallest seen so far.\n\nThey start as `big1 = big2 = 0` and `small1 = small2 = ∞`. Each number is compared against both pairs exactly once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "big1", value: "0" },
                { name: "big2", value: "0" },
                { name: "small1", value: "∞" },
                { name: "small2", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "x = 5: 5 ≥ big1 = 0",
          body:
            "`5 ≥ 0` is true, so 5 slides into the first big slot and the old champion 0 shifts down to `big2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "5", op: "≥", right: "0", result: "True", verdict: "match", verdictText: "new biggest" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "big1", value: "5", state: "found" },
                { name: "big2", value: "0" },
                { name: "small1", value: "∞" },
                { name: "small2", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "x = 5: 5 ≤ small1 = ∞",
          body:
            "The same number is also a candidate for the small pair: `5 ≤ ∞`, so `(small1, small2)` becomes `(5, ∞)`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "5", op: "≤", right: "∞", result: "True", verdict: "match", verdictText: "new smallest" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "big1", value: "5" },
                { name: "big2", value: "0" },
                { name: "small1", value: "5", state: "found" },
                { name: "small2", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "x = 6: 6 ≥ big1 = 5",
          body:
            "6 beats the current maximum, so it becomes `big1` and 5 drops to `big2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "6", op: "≥", right: "5", result: "True", verdict: "match", verdictText: "new biggest" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "big1", value: "6", state: "found" },
                { name: "big2", value: "5" },
                { name: "small1", value: "5" },
                { name: "small2", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "x = 6: 6 ≤ 5 is false",
          body:
            "6 is not ≤ `small1 = 5`, so the `elif` asks the second question: is `6 < small2 = ∞`? Yes - `small2` becomes 6 while 5 stays the smallest.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "6", op: "≤", right: "5", result: "False", verdict: "too-big", verdictText: "try the elif" },
            { kind: "calc", left: "6", op: "<", right: "∞", result: "True", verdict: "match", verdictText: "second smallest" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "big1", value: "6" },
                { name: "big2", value: "5" },
                { name: "small1", value: "5" },
                { name: "small2", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 2: neither big branch fires",
          body:
            "`2 ≥ 6` is false and `2 > 5` is false, so the big pair is untouched.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "2", op: "≥", right: "6", result: "False", verdict: "too-small" },
            { kind: "calc", left: "2", op: ">", right: "5", result: "False", verdict: "too-small" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "big1", value: "6" },
                { name: "big2", value: "5" },
                { name: "small1", value: "5" },
                { name: "small2", value: "6" },
              ],
            },
          ],
        },
        {
          title: "x = 2: 2 ≤ small1 = 5",
          body:
            "The small side does change: 2 becomes the new minimum and 5 moves to `small2`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "2", op: "≤", right: "5", result: "True", verdict: "match", verdictText: "new smallest" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "big1", value: "6" },
                { name: "big2", value: "5" },
                { name: "small1", value: "2", state: "found" },
                { name: "small2", value: "5" },
              ],
            },
          ],
        },
        {
          title: "x = 7: 7 ≥ big1 = 6",
          body:
            "7 is the biggest yet: `(big1, big2) = (7, 6)`. On the small side `7 ≤ 2` and `7 < 5` both fail, so nothing else moves.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", left: "7", op: "≥", right: "6", result: "True", verdict: "match", verdictText: "new biggest" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "big1", value: "7", state: "found" },
                { name: "big2", value: "6" },
                { name: "small1", value: "2" },
                { name: "small2", value: "5" },
              ],
            },
          ],
        },
        {
          title: "x = 4: big side unchanged",
          body:
            "`4 ≥ 7` is false and `4 > 6` is false - the two largest stay 7 and 6.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "calc", left: "4", op: "≥", right: "7", result: "False", verdict: "too-small" },
            { kind: "calc", left: "4", op: ">", right: "6", result: "False", verdict: "too-small" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "big1", value: "7" },
                { name: "big2", value: "6" },
                { name: "small1", value: "2" },
                { name: "small2", value: "5" },
              ],
            },
          ],
        },
        {
          title: "x = 4: 4 < small2 = 5",
          body:
            "`4 ≤ 2` is false, but the `elif` succeeds: `4 < 5`, so `small2` becomes 4. The small pair is now (2, 4).",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 2, 7, 4],
              states: { 4: "active" },
              pointers: [{ name: "x", index: 4 }],
            },
            { kind: "calc", left: "4", op: "≤", right: "2", result: "False", verdict: "too-big", verdictText: "try the elif" },
            { kind: "calc", left: "4", op: "<", right: "5", result: "True", verdict: "match", verdictText: "second smallest" },
            {
              kind: "vars",
              label: "slots",
              items: [
                { name: "big1", value: "7" },
                { name: "big2", value: "6" },
                { name: "small1", value: "2" },
                { name: "small2", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 42 − 8",
          body:
            "All numbers seen: `big1 * big2 = 7 * 6 = 42` and `small1 * small2 = 2 * 4 = 8`.\n\nOne linear pass with four integer variables - O(n) time and O(1) space, matching the reference solution.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "42", op: "−", right: "8", result: "34", verdict: "match", verdictText: "the maximum difference" },
            { kind: "answer", label: "return", value: "34", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
