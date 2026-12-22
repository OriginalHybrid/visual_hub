import type { Lesson } from "../../lib/types";

export const sumOfBeautyInTheArray: Lesson = {
  question: 2012,
  statement:
    "For an interior index `i` (1 ≤ i ≤ n-2), its beauty is **2** when every element to its left is smaller than `nums[i]` and every element to its right is larger; **1** when only its neighbours surround it (`nums[i-1] < nums[i] < nums[i+1]`); otherwise **0**. Return the sum of the beauties of all interior indices.",
  example: {
    input: "nums = [1, 2, 3]",
    output: "2",
    explanation: "Only i = 1 is interior: 1 < 2 < 3, so it scores 2 points.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every interior index, rescan everything to its left and right.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "n = len(nums)",
        "total = 0",
        "for i in range(1, n - 1):",
        "    left_ok  = all(nums[j] < nums[i] for j < i)",
        "    right_ok = all(nums[k] > nums[i] for k > i)",
        "    if left_ok and right_ok:",
        "        total += 2",
        "    elif nums[i-1] < nums[i] < nums[i+1]:",
        "        total += 1",
        "return total",
      ],
      code: `def sum_of_beauty(nums):
    n = len(nums)
    total = 0
    for i in range(1, n - 1):
        left_ok = all(nums[j] < nums[i] for j in range(i))
        right_ok = all(nums[k] > nums[i] for k in range(i + 1, n))
        if left_ok and right_ok:
            total += 2
        elif nums[i - 1] < nums[i] < nums[i + 1]:
            total += 1
    return total`,
      steps: [
        {
          title: "Set up: n = 4, total = 0",
          body:
            "Only interior indices can be beautiful: `i` runs from 1 to n - 2 = 2. The window marks that range - indices 0 and 3 are never scored.\n\nWe trace `[2, 4, 6, 4]` here because it hits both the 2-point branch and the 1-point fallback.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 4],
              window: { from: 1, to: 2 },
              caption: "only i = 1 and i = 2 are interior",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: check the left side",
          body:
            "`left_ok` asks: is every `nums[j]` with `j < 1` smaller than `nums[1] = 4`? Only `j = 0` exists, and `2 < 4` is true.\n\nSo `left_ok = True`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 4],
              states: { 0: "compare", 1: "active", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "2 < 4", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "2 < 4", value: "true", state: "found" },
                { name: "left_ok", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: check the right side",
          body:
            "`right_ok` needs every value right of i to be **greater** than 4. At `k = 2`: `6 > 4` is true. At `k = 3`: `4 > 4` is false - equal is not greater.\n\nOne failure is enough, so `right_ok = False`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Strict inequalities matter",
            text: "The beauty-2 rule needs nums[i] strictly between the two sides. A duplicate on either side blocks it, no matter how large the other values are.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 4],
              states: { 1: "active", 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [
                { from: 1, to: 2, label: "6 > 4", tone: "mint" },
                { from: 1, to: 3, label: "4 > 4", tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "6 > 4", value: "true", state: "found" },
                { name: "4 > 4", value: "false", state: "muted" },
                { name: "right_ok", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Not 2 points → check neighbours",
          body:
            "`left_ok and right_ok` is false, so the 2-point branch is skipped. The `elif` asks the weaker question: do the immediate neighbours surround `nums[1]`?\n\nCompute it: `2 < 4` is true and `4 < 6` is true.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 4],
              states: { 0: "compare", 1: "active", 2: "compare", 3: "muted" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [
                { from: 0, to: 1, label: "2 < 4", tone: "amber" },
                { from: 1, to: 2, label: "4 < 6", tone: "amber" },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "4", result: "true" },
            { kind: "calc", left: "4", op: "<", right: "6", result: "true" },
          ],
        },
        {
          title: "Beauty 1 → total = 1",
          body:
            "The neighbour condition holds, so this index earns 1 point: `total = 0 + 1 = 1`.\n\nA value can beat both neighbours yet still fail the all-left / all-right test - that is exactly the difference between 2 and 1.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 4],
              states: { 1: "found", 2: "muted", 3: "muted" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 2: check the left side",
          body:
            "`nums[2] = 6`. Left values: `j = 0` gives `2 < 6` true, `j = 1` gives `4 < 6` true → `left_ok = True`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 4],
              states: { 0: "compare", 1: "compare", 2: "active", 3: "muted" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [
                { from: 0, to: 2, label: "2 < 6", tone: "mint" },
                { from: 1, to: 2, label: "4 < 6", tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "2 < 6", value: "true", state: "found" },
                { name: "4 < 6", value: "true", state: "found" },
                { name: "left_ok", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: check the right side",
          body:
            "Right of i there is only `k = 3`: is `4 > 6`? No.\n\nSo `right_ok = False` again - the 2-point branch is out.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 4],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 3, label: "4 > 6", tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "4 > 6", value: "false", state: "muted" },
                { name: "right_ok", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Neighbour check also fails",
          body:
            "The `elif` compares `nums[1] < 6 < nums[3]`: `4 < 6` is true, but `6 < 4` is false.\n\nSo beauty is 0 and `total` stays at 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 4],
              states: { 1: "compare", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [
                { from: 1, to: 2, label: "4 < 6", tone: "amber" },
                { from: 2, to: 3, label: "6 < 4", tone: "muted" },
              ],
            },
            { kind: "calc", left: "4", op: "<", right: "6", result: "true" },
            { kind: "calc", left: "6", op: "<", right: "4", result: "false" },
          ],
        },
        {
          title: "Return total",
          body:
            "Both interior indices are processed. Return `total = 1`.\n\nIt is correct, but each index rescanned the whole array - O(n²) when n is large.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "answer", label: "return", value: "1", sub: "[2, 4, 6, 4] → 1" },
          ],
        },
      ],
    },
    {
      id: "prefix-suffix",
      name: "Prefix max + suffix min",
      tagline: "Precompute the extreme of each side, then every index is a single comparison.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "left_max[i]  = max(nums[0..i])     # scan left → right",
        "right_min[i] = min(nums[i..n-1])   # scan right → left",
        "total = 0",
        "for i in range(1, n - 1):",
        "    if left_max[i-1] < nums[i] < right_min[i+1]:",
        "        total += 2",
        "    elif nums[i-1] < nums[i] < nums[i+1]:",
        "        total += 1",
        "return total",
      ],
      code: `def sum_of_beauty(nums):
    n = len(nums)
    left_max = [nums[0]] * n
    for i in range(1, n):
        left_max[i] = max(left_max[i - 1], nums[i])
    right_min = [nums[-1]] * n
    for i in range(n - 2, -1, -1):
        right_min[i] = min(right_min[i + 1], nums[i])
    total = 0
    for i in range(1, n - 1):
        if left_max[i - 1] < nums[i] < right_min[i + 1]:
            total += 2
        elif nums[i - 1] < nums[i] < nums[i + 1]:
            total += 1
    return total`,
      steps: [
        {
          title: "Prefix maxima",
          body:
            "`left_max[i]` is the largest value in `nums[0..i]`. Scan left to right: 1, then `max(1, 2) = 2`, then `max(2, 3) = 3`.\n\nSo `left_max[i-1]` answers “is anything on my left bigger?” in O(1).",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "left_max",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              caption: "max of everything up to this index",
            },
          ],
        },
        {
          title: "Suffix minima",
          body:
            "`right_min[i]` is the smallest value in `nums[i..n-1]`. Scan right to left: 3, then `min(2, 3) = 2`, then `min(1, 2) = 1`.\n\nNow `right_min[i+1]` answers “is anything on my right smaller?” in O(1).",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "right_min",
              values: [1, 2, 3],
              states: { 0: "active", 1: "visited", 2: "visited" },
              caption: "min of everything from this index onward",
            },
          ],
        },
        {
          title: "Enter the scoring loop",
          body: "`total = 0`, and the loop visits the only interior index, `i = 1`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 1, to: 1 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "i", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: compare the extremes",
          body:
            "The test is `left_max[0] < nums[1] < right_min[2]`: `1 < 2` and `2 < 3`, both true.\n\nThese bounds are not just the neighbours - they cover the entire left and right sides.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [
                { from: 0, to: 1, label: "1 < 2", tone: "mint" },
                { from: 1, to: 2, label: "2 < 3", tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left_max[0]", value: "1" },
                { name: "right_min[2]", value: "3" },
              ],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "true" },
            { kind: "calc", left: "2", op: "<", right: "3", result: "true" },
          ],
        },
        {
          title: "Beauty 2 → total = 2",
          body: "Both conditions hold, so add 2: `total = 0 + 2 = 2`. The `elif` is never consulted.",
          pseudoLine: 6,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why precompute",
            text: "Without the two arrays, each index would rescan its whole left and right sides. With them, the expensive work happens once, outside the loop.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "found", 2: "muted" },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "The loop has no more interior indices, so return `total = 2`.\n\nTwo linear passes plus one linear scoring pass: O(n) time, at the cost of two arrays.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "running-prefix",
      name: "Suffix min + running max",
      tagline: "Keep only the suffix array; carry the prefix maximum in a scalar as you scan left to right.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "right_min[i] = min(nums[i..n-1])   # one right-to-left pass",
        "total = 0",
        "left_max = nums[0]",
        "for i in range(1, n - 1):",
        "    if left_max < nums[i] < right_min[i+1]:",
        "        total += 2",
        "    elif nums[i-1] < nums[i] < nums[i+1]:",
        "        total += 1",
        "    left_max = max(left_max, nums[i])",
        "return total",
      ],
      code: `def sum_of_beauty(nums):
    n = len(nums)
    right_min = [nums[-1]] * n
    for i in range(n - 2, -1, -1):
        right_min[i] = min(right_min[i + 1], nums[i])
    total = 0
    left_max = nums[0]
    for i in range(1, n - 1):
        if left_max < nums[i] < right_min[i + 1]:
            total += 2
        elif nums[i - 1] < nums[i] < nums[i + 1]:
            total += 1
        left_max = max(left_max, nums[i])
    return total`,
      steps: [
        {
          title: "Right minima in one pass",
          body:
            "Same precomputation as before, but we only keep `right_min` - the prefix maximum will be maintained on the fly.\n\nRight to left: 3, `min(2, 3) = 2`, `min(1, 2) = 1`, so `right_min = [1, 2, 3]`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "right_min",
              values: [1, 2, 3],
              states: { 0: "active", 1: "visited", 2: "visited" },
              caption: "min of everything from this index onward",
            },
          ],
        },
        {
          title: "Initialise the scan",
          body:
            "`total = 0` and `left_max = nums[0] = 1`. During the scan, `left_max` always holds the maximum of everything strictly left of `i` - no array required.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "left_max", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: compare",
          body:
            "At `i = 1`: is `left_max < 2 < right_min[2]`? `left_max = 1` and `right_min[2] = 3`, so `1 < 2` and `2 < 3` - both true.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [
                { from: 0, to: 1, label: "1 < 2", tone: "mint" },
                { from: 1, to: 2, label: "2 < 3", tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left_max", value: "1" },
                { name: "right_min[2]", value: "3" },
              ],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "true" },
            { kind: "calc", left: "2", op: "<", right: "3", result: "true" },
          ],
        },
        {
          title: "Beauty 2 → total = 2",
          body: "Two points: `total = 0 + 2 = 2`. The `elif` is skipped.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "muted", 1: "found", 2: "muted" },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Update left_max",
          body:
            "After scoring, fold `nums[1]` into the running maximum: `max(1, 2) = 2`.\n\nThe loop then ends - `range(1, 2)` had only `i = 1`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "left_max", value: "2", state: "found" },
                { name: "total", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Return `total = 2`. One right-to-left pass to build the suffix minima, then one left-to-right pass that scores and updates `left_max` together - O(n) time.",
          pseudoLine: 10,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Half the memory",
            text: "The prefix maximum never needs to be looked up out of order, so a single scalar replaces the whole left_max array. Only the suffix side must be precomputed.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
