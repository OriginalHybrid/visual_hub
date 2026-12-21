import type { Lesson } from "../../lib/types";

const NUMS = [-2, -1, 0, 0, 1, 2];

export const fourSum: Lesson = {
  question: 18,
  statement:
    "Given an array `nums` of n integers and an integer `target`, return every **unique** quadruplet `[nums[a], nums[b], nums[c], nums[d]]` - four distinct indices whose values add up to `target`. The answer must not contain duplicate quadruplets.",
  example: {
    input: "nums = [1, 0, -1, 0, -2, 2], target = 0",
    output: "[[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]",
    explanation: "-2 + -1 + 1 + 2 = 0, -2 + 0 + 0 + 2 = 0 and -1 + 0 + 0 + 1 = 0.",
  },
  tags: ["Array", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try all four-index combinations and keep the sums that hit the target in a set.",
      time: "O(n⁴)",
      space: "O(#quadruplets)",
      pseudocode: [
        "nums.sort()",
        "found = set()",
        "for i < j < k < l over all index choices:",
        "    total = nums[i] + nums[j] + nums[k] + nums[l]",
        "    if total == target:",
        "        found.add((nums[i], nums[j], nums[k], nums[l]))",
        "return list(found)",
      ],
      code: `def four_sum(nums, target):
    nums.sort()
    found = set()
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                for l in range(k + 1, n):
                    total = nums[i] + nums[j] + nums[k] + nums[l]
                    if total == target:
                        found.add((nums[i], nums[j], nums[k], nums[l]))
    return [list(q) for q in found]`,
      steps: [
        {
          title: "Sort, then try every quadruple",
          body:
            "The most literal solution: pick four different indexes and add their values. Sorting first puts every quadruplet in non-decreasing order, so the same values always produce the same tuple - a set can dedupe them.\n\nThe four pointers `i < j < k < l` start at the first possible combination.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 1: "compare", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2 },
                { name: "l", index: 3 },
              ],
            },
            { kind: "hash", label: "found", entries: [], emptyHint: "no quadruplet yet" },
            {
              kind: "vars",
              items: [
                { name: "target", value: "0" },
                { name: "n", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Compute: -2 + -1 + 0 + 0",
          body:
            "Always add first, decide after. The four highlighted cells are `nums[0..3]`: `-2 + -1 + 0 + 0 = -3`.\n\n`-3` is far below the target 0, so this quadruple cannot be the answer.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 1: "compare", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2 },
                { name: "l", index: 3 },
              ],
            },
            {
              kind: "calc",
              left: "-2 + -1",
              op: "+",
              right: "0 + 0",
              result: "-3",
              verdict: "too-small",
              verdictText: "-3 < target 0",
            },
          ],
        },
        {
          title: "Not 0 → advance l",
          body:
            "The `if` fails, so the innermost loop moves on: `l` becomes 4 and the next quadruple is tried. Nothing is stored - the set `found` stays empty.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "compare", 1: "compare", 2: "compare", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2 },
                { name: "l", index: 4 },
              ],
            },
            {
              kind: "calc",
              left: "-2 + -1",
              op: "+",
              right: "0 + 0",
              result: "-3",
              verdict: "too-small",
              verdictText: "still ≠ 0 · l += 1",
            },
            { kind: "hash", label: "found", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "First hit: -2 + -1 + 1 + 2",
          body:
            "The loops keep marching - `l` runs out, `k` moves up, then `j` - until `i=0, j=1, k=4, l=5`. Now: `-2 + -1 + 1 + 2 = 0`.\n\nThat equals the target, so the `if` succeeds.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 1: "compare", 4: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 4 },
                { name: "l", index: 5 },
              ],
            },
            {
              kind: "calc",
              left: "-2 + -1",
              op: "+",
              right: "1 + 2",
              result: "0",
              verdict: "match",
              verdictText: "equals target 0",
            },
          ],
        },
        {
          title: "Store (-2, -1, 1, 2)",
          body:
            "Add the sorted quadruple to the set. The contributing cells turn green and `found` gains its first row.\n\nA set ignores duplicates, which matters because `nums` contains two 0s - the same quadruplet can be built from different indexes.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "found", 1: "found", 4: "found", 5: "found" },
            },
            { kind: "hash", label: "found", entries: [{ key: "(-2, -1, 1, 2)", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Next hit: -2 + 0 + 0 + 2",
          body:
            "Scanning continues with `j = 2`: `-2 + 0 + 0 + 2 = 0` - another match, stored as `(-2, 0, 0, 2)`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 2: "compare", 3: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2 },
                { name: "k", index: 3 },
                { name: "l", index: 5 },
              ],
            },
            {
              kind: "calc",
              left: "-2 + 0",
              op: "+",
              right: "0 + 2",
              result: "0",
              verdict: "match",
              verdictText: "equals target 0",
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "(-2, -1, 1, 2)", value: "✓" },
                { key: "(-2, 0, 0, 2)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "All three quadruplets",
          body:
            "One more match appears at `i=1, j=2, k=3, l=4`: `-1 + 0 + 0 + 1 = 0`. After that no combination is left.\n\nBrute force is correct, but it checked C(6,4) = 15 quadruples here - and grows like n⁴.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "(-2, -1, 1, 2)", value: "✓" },
                { key: "(-2, 0, 0, 2)", value: "✓" },
                { key: "(-1, 0, 0, 1)", value: "✓", state: "new" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]",
              sub: "every quadruplet sums to 0",
            },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Fix two numbers, then squeeze the sorted middle with a left/right pair.",
      time: "O(n³)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "for i in 0 .. n-4:",
        "    skip if nums[i] == nums[i-1]",
        "    for j in i+1 .. n-3:",
        "        left, right = j + 1, n - 1",
        "        while left < right:",
        "            total = nums[i] + nums[j] + nums[left] + nums[right]",
        "            if total == target:",
        "                record; left += 1; right -= 1",
        "            elif total < target: left += 1",
        "            else: right -= 1",
        "return result",
      ],
      code: `def four_sum(nums, target):
    nums.sort()
    found = set()
    n = len(nums)
    for i in range(n - 3):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        for j in range(i + 1, n - 2):
            left, right = j + 1, n - 1
            while left < right:
                total = nums[i] + nums[j] + nums[left] + nums[right]
                if total == target:
                    found.add((nums[i], nums[j], nums[left], nums[right]))
                    left += 1
                    right -= 1
                elif total < target:
                    left += 1
                else:
                    right -= 1
    return [list(q) for q in sorted(found)]`,
      steps: [
        {
          title: "Fix i and j, squeeze the middle",
          body:
            "Sort once. Now fix the first two numbers `i` and `j`; the other two come from the sorted slice to their right. Because it is sorted, a pair of pointers `left` and `right` can find matching pairs without retrying combinations.\n\n`left` starts right after `j`, `right` at the end. `i` skips repeated values, and `found` is a set, so duplicated `j` values cannot create duplicate output.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 1: "active", 2: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "left", index: 2 },
                { name: "right", index: 5 },
              ],
            },
            { kind: "hash", label: "found", entries: [], emptyHint: "no quadruplet yet" },
            { kind: "vars", items: [{ name: "target", value: "0" }] },
          ],
        },
        {
          title: "Compute: -2 + -1 + 0 + 2",
          body:
            "Add the four current values before deciding anything: `-2 + -1 + 0 + 2 = -1`.\n\nCompare with the target: `-1 < 0`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 1: "active", 2: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "left", index: 2 },
                { name: "right", index: 5 },
              ],
              connectors: [{ from: 2, to: 5, label: "left + right", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "-2 + -1",
              op: "+",
              right: "0 + 2",
              result: "-1",
              verdict: "too-small",
              verdictText: "-1 < target 0",
            },
          ],
        },
        {
          title: "Too small → left += 1",
          body:
            "In a sorted array `nums[left]` is the smallest value of the remaining pair. If the sum is too small, the only way to raise it is a bigger left value - so discard index 2 and move `left` to 3.\n\nNo valid pair can contain index 2: even with the largest right, the sum was too small.",
          pseudoLine: 10,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why discarding is safe",
            text: "Sorted order means moving left right can only increase the sum, and moving right left can only decrease it. Each step throws away a value that cannot work.",
          },
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 1: "active", 2: "out", 3: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "left", index: 3 },
                { name: "right", index: 5 },
              ],
              connectors: [{ from: 2, to: 5, label: "discarded", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "-2 + -1",
              op: "+",
              right: "0 + 2",
              result: "-1",
              verdict: "too-small",
              verdictText: "still < 0 · move left",
            },
          ],
        },
        {
          title: "Second 0, same sum → left = 4",
          body:
            "`left = 3` is another 0, so the sum is identical: `-2 + -1 + 0 + 2 = -1`. Still too small, so `left` moves again - now onto 1.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 1: "active", 2: "out", 3: "out", 4: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "left", index: 4 },
                { name: "right", index: 5 },
              ],
            },
            {
              kind: "calc",
              left: "-2 + -1",
              op: "+",
              right: "0 + 2",
              result: "-1",
              verdict: "too-small",
              verdictText: "still < 0 · left = 4",
            },
          ],
        },
        {
          title: "Compute: -2 + -1 + 1 + 2 = 0",
          body: "Now `left = 4` (value 1): `-2 + -1 + 1 + 2 = 0` - exactly the target.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 1: "active", 2: "out", 3: "out", 4: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "left", index: 4 },
                { name: "right", index: 5 },
              ],
            },
            {
              kind: "calc",
              left: "-2 + -1",
              op: "+",
              right: "1 + 2",
              result: "0",
              verdict: "match",
              verdictText: "equals target 0",
            },
          ],
        },
        {
          title: "Record it, then shrink both ends",
          body:
            "Store `(-2, -1, 1, 2)`, then move both pointers inward: `left = 5`, `right = 4`. They crossed, so this `(i, j)` pair is finished.\n\nAfter a match you must move both - keeping either end with a different partner cannot give the same sum.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "found", 1: "found", 4: "found", 5: "found" },
              pointers: [
                { name: "left", index: 5 },
                { name: "right", index: 4 },
              ],
              caption: "the pointers crossed - the while loop ends",
            },
            { kind: "hash", label: "found", entries: [{ key: "(-2, -1, 1, 2)", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "j = 2: -2 + 0 + 0 + 2 = 0",
          body:
            "`j` moves to 2 (value 0), `left = 3`, `right = 5`: `-2 + 0 + 0 + 2 = 0`. Another match, stored as `(-2, 0, 0, 2)`.\n\nAgain both pointers move inward and cross.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 2: "active", 3: "compare", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2 },
                { name: "left", index: 3 },
                { name: "right", index: 5 },
              ],
            },
            {
              kind: "calc",
              left: "-2 + 0",
              op: "+",
              right: "0 + 2",
              result: "0",
              verdict: "match",
              verdictText: "equals target 0",
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "(-2, -1, 1, 2)", value: "✓" },
                { key: "(-2, 0, 0, 2)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: -1 + 0 + 0 + 1 = 0",
          body:
            "With `j = 2` exhausted, `i` moves to 1. At `j = 2`, `right` first pulled back from 5 (sum 1, too big) to 4. Now `-1 + 0 + 0 + 1 = 0` - the last match, stored as `(-1, 0, 0, 1)`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "found", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2 },
                { name: "left", index: 3 },
                { name: "right", index: 4 },
              ],
            },
            {
              kind: "calc",
              left: "-1 + 0",
              op: "+",
              right: "0 + 1",
              result: "0",
              verdict: "match",
              verdictText: "equals target 0",
            },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "(-2, -1, 1, 2)", value: "✓" },
                { key: "(-2, 0, 0, 2)", value: "✓" },
                { key: "(-1, 0, 0, 1)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the three quadruplets",
          body:
            "No `(i, j)` pair remains. For each fixed pair the while loop touched each end at most once, so the cost is O(n³) - the expected interview solution.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "found (final)",
              entries: [
                { key: "(-2, -1, 1, 2)", value: "✓" },
                { key: "(-2, 0, 0, 2)", value: "✓" },
                { key: "(-1, 0, 0, 1)", value: "✓" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]",
              sub: "O(n³) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "pair-sum-hash",
      name: "Pair-sum hash map",
      tagline: "Index every pair sum once, then each last pair looks up its complement in O(1).",
      time: "O(n² · p)",
      space: "O(n²)",
      pseudocode: [
        "nums.sort()",
        "pairs = {}    # sum -> list of index pairs",
        "for i < j: pairs[nums[i] + nums[j]].append((i, j))",
        "found = set()",
        "for k < l:",
        "    need = target - nums[k] - nums[l]",
        "    for (i, j) in pairs.get(need, []):",
        "        if j < k:",
        "            found.add((nums[i], nums[j], nums[k], nums[l]))",
        "return sorted(found)",
      ],
      code: `def four_sum(nums, target):
    nums.sort()
    pairs = {}
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            pairs.setdefault(nums[i] + nums[j], []).append((i, j))
    found = set()
    for k in range(2, len(nums)):
        for l in range(k + 1, len(nums)):
            need = target - nums[k] - nums[l]
            for i, j in pairs.get(need, []):
                if j < k:
                    found.add((nums[i], nums[j], nums[k], nums[l]))
    return [list(q) for q in sorted(found)]`,
      steps: [
        {
          title: "Index the first pair: -2 + -1",
          body:
            "Idea: precompute every pair sum once. Then for the last two numbers `(k, l)` the needed first pair sum is `target - nums[k] - nums[l]` - one dictionary lookup instead of two more loops.\n\nFirst pair `(0, 1)`: `-2 + -1 = -3`, stored under key `-3`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
              ],
            },
            { kind: "calc", left: "-2", op: "+", right: "-1", result: "-3" },
            { kind: "hash", label: "pairs", entries: [{ key: "-3", value: "(0, 1)", state: "new" }] },
          ],
        },
        {
          title: "i = 0 done: five pairs indexed",
          body:
            "`j` walks to the end: `-2 + 2 = 0` is the last one. The map now holds `-3 → (0,1)`, `-2 → (0,2),(0,3)`, `-1 → (0,4)` and `0 → (0,5)`.\n\nThe full double loop indexes all C(6,2) = 15 pairs like this.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "active", 5: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 5 },
              ],
            },
            { kind: "calc", left: "-2", op: "+", right: "2", result: "0" },
            {
              kind: "hash",
              label: "pairs",
              entries: [
                { key: "-3", value: "(0, 1)" },
                { key: "-2", value: "(0, 2), (0, 3)" },
                { key: "-1", value: "(0, 4)" },
                { key: "0", value: "(0, 5)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "k = 2, l = 3: which sum do we need?",
          body:
            "Now scan the last two indexes. `need = target - nums[k] - nums[l] = 0 - 0 - 0 = 0`.\n\nCompute `need` first, then look it up.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 2: "active", 3: "active" },
              pointers: [
                { name: "k", index: 2 },
                { name: "l", index: 3 },
              ],
            },
            {
              kind: "calc",
              label: "need = target − nums[k] − nums[l]",
              left: "0 − 0",
              op: "−",
              right: "0",
              result: "0",
            },
          ],
        },
        {
          title: "Look up 0 → no usable pair",
          body:
            "`pairs[0]` holds `(0,5)`, `(1,4)` and `(2,3)`. A first pair may only be used if its second index is **before** `k = 2` - otherwise an index would appear twice.\n\nAll three pairs end at 2 or later, so every one is rejected.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "pairs[0]",
              entries: [
                { key: "(0, 5)", value: "j = 5 ≥ k → reject", state: "muted" },
                { key: "(1, 4)", value: "j = 4 ≥ k → reject", state: "muted" },
                { key: "(2, 3)", value: "j = 3 ≥ k → reject", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 2: "active", 3: "active" },
              pointers: [
                { name: "k", index: 2 },
                { name: "l", index: 3 },
              ],
            },
          ],
        },
        {
          title: "k = 3, l = 4: need = 0 − 0 − 1",
          body: "Next pair: `need = 0 - 0 - 1 = -1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 3: "active", 4: "active" },
              pointers: [
                { name: "k", index: 3 },
                { name: "l", index: 4 },
              ],
            },
            {
              kind: "calc",
              label: "need = target − nums[k] − nums[l]",
              left: "0 − 0",
              op: "−",
              right: "1",
              result: "-1",
            },
          ],
        },
        {
          title: "pairs[-1] has one usable pair",
          body:
            "`pairs[-1]` = `(0,4)`, `(1,2)`, `(1,3)`. Filter by `j < k = 3`: only `(1,2)` passes. So `nums[1] + nums[2] = -1 + 0` completes the quadruplet.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "pairs[-1]",
              entries: [
                { key: "(0, 4)", value: "j = 4 ≥ 3 → reject", state: "muted" },
                { key: "(1, 2)", value: "j = 2 < 3 → usable", state: "found" },
                { key: "(1, 3)", value: "j = 3 ≥ 3 → reject", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Record (-1, 0, 0, 1)",
          body: "The quadruplet is `(nums[1], nums[2], nums[3], nums[4]) = (-1, 0, 0, 1)`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "hash", label: "found", entries: [{ key: "(-1, 0, 0, 1)", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "k = 4, l = 5: need = 0 − 1 − 2",
          body: "The last scan pair: `need = 0 - 1 - 2 = -3`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 4: "active", 5: "active" },
              pointers: [
                { name: "k", index: 4 },
                { name: "l", index: 5 },
              ],
            },
            {
              kind: "calc",
              label: "need = target − nums[k] − nums[l]",
              left: "0 − 1",
              op: "−",
              right: "2",
              result: "-3",
            },
          ],
        },
        {
          title: "pairs[-3] = (0, 1) → match",
          body:
            "`(0,1)` has `j = 1 < k = 4`, so it is usable: `-2 + -1 + 1 + 2 = 0` is recorded as `(-2, -1, 1, 2)`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "pairs[-3]", entries: [{ key: "(0, 1)", value: "j = 1 < 4 → usable", state: "found" }] },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "(-1, 0, 0, 1)", value: "✓" },
                { key: "(-2, -1, 1, 2)", value: "✓", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "nums (sorted)",
              values: NUMS,
              states: { 0: "found", 1: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Return all three",
          body:
            "One scan pair was skipped above: `k=3, l=5` needed `-2`, and `pairs[-2]` gave `(0,2)`, adding `(-2, 0, 0, 2)`. Final set: three quadruplets.\n\nIndexing pairs costs O(n²) memory; each scan pair is then a dictionary lookup, which is why this wins in practice when pair sums rarely collide.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "found (final)",
              entries: [
                { key: "(-1, 0, 0, 1)", value: "✓" },
                { key: "(-2, -1, 1, 2)", value: "✓" },
                { key: "(-2, 0, 0, 2)", value: "✓" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]",
              sub: "sorted(found) · O(n²) memory",
            },
          ],
        },
      ],
    },
  ],
};
