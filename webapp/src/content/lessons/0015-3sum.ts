import type { Lesson } from "../../lib/types";

export const threeSum: Lesson = {
  question: 15,
  statement:
    "Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that `i`, `j` and `k` are all different indices and `nums[i] + nums[j] + nums[k] == 0`. The solution set must not contain duplicate triplets.",
  example: {
    input: "nums = [-1, 0, 1, 2, -1, -4]",
    output: "[[-1, -1, 2], [-1, 0, 1]]",
    explanation: "-1 + -1 + 2 = 0 and -1 + 0 + 1 = 0. No other distinct triplet sums to zero.",
  },
  tags: ["Array", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Three nested loops",
      tagline: "Try every triple of indices, keep the ones that sum to zero, dedupe with a set.",
      time: "O(n³)",
      space: "O(k) for the result set",
      pseudocode: [
        "result = set()",
        "for i in range(n):",
        "    for j in range(i+1, n):",
        "        for k in range(j+1, n):",
        "            if nums[i] + nums[j] + nums[k] == 0:",
        "                result.add(tuple(sorted((nums[i], nums[j], nums[k]))))",
        "return [list(t) for t in result]",
      ],
      code: `def three_sum(nums):
    result = set()
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            for k in range(j + 1, len(nums)):
                if nums[i] + nums[j] + nums[k] == 0:
                    result.add(tuple(sorted((nums[i], nums[j], nums[k]))))
    return [list(t) for t in result]`,
      steps: [
        {
          title: "Try every triple",
          body:
            "Three nested loops pick every ordered triple of indices `i < j < k` - for n = 6 that is C(6,3) = 20 triples.\n\nA `set` collects the sorted triples, so the same values found in another order only count once.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            { kind: "hash", label: "result (set)", entries: [], emptyHint: "no triplets yet" },
            { kind: "vars", items: [{ name: "triples to check", value: "20" }] },
          ],
        },
        {
          title: "Compute -1 + 0 + 1",
          body:
            "The current triple is `nums[0] + nums[1] + nums[2]` = `-1 + 0 + 1` = 0.\n\nBefore any decision, just compute the sum.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "-1 + 0 + 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "-1 + 0",
              op: "+",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "equals 0",
            },
          ],
        },
        {
          title: "Sum is 0 → record the triple",
          body:
            "The condition matches, so sort the values - `(-1, 0, 1)` - and add the tuple to the set.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "hash", label: "result (set)", entries: [{ key: "(-1, 0, 1)", value: "✓", state: "found" }] },
          ],
        },
        {
          title: "Next triple: -1 + 0 + 2",
          body:
            "`k` advances: now `(0, 1, 3)`. The sum is `-1 + 0 + 2 = 1`.\n\nNot 0, so nothing is recorded.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 0: "active", 1: "active", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "-1 + 0",
              op: "+",
              right: "2",
              result: "1",
              verdict: "too-big",
              verdictText: "1 ≠ 0 → skip",
            },
          ],
        },
        {
          title: "Five triples later: -1 + 2 + (-1)",
          body:
            "The loops keep running: `(0,1,4)` = -2, `(0,1,5)` = -5, `(0,2,3)` = 2, `(0,2,4)` = -1, `(0,2,5)` = -4 - none hit 0.\n\nNow `j = 3`, `k = 4`: `-1 + 2 + (-1)` = 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 0: "active", 3: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3 },
                { name: "k", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 4, label: "-1 + 2 - 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "-1 + 2",
              op: "+",
              right: "-1",
              result: "0",
              verdict: "match",
              verdictText: "equals 0",
            },
          ],
        },
        {
          title: "Record (-1, -1, 2)",
          body: "Sorted: `(-1, -1, 2)`. It is not in the set yet, so it is added.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 0: "found", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "result (set)",
              entries: [
                { key: "(-1, 0, 1)", value: "✓" },
                { key: "(-1, -1, 2)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Later: 0 + 1 + (-1) = 0 again",
          body:
            "A few i-values later the triple `(1, 2, 4)` is `0 + 1 + (-1)` - a sum of 0 again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 1: "active", 2: "active", 4: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2 },
                { name: "k", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "0 + 1",
              op: "+",
              right: "-1",
              result: "0",
              verdict: "match",
              verdictText: "equals 0",
            },
          ],
        },
        {
          title: "Sorted tuple already in the set",
          body:
            "Sorted it is `(-1, 0, 1)` - the exact tuple recorded earlier. The set silently ignores the duplicate, which is exactly why we sort before inserting.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "result (set)",
              entries: [
                { key: "(-1, 0, 1)", value: "already there", state: "found" },
                { key: "(-1, -1, 2)", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "new triple", value: "(-1, 0, 1)" },
                { name: "added?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return both triplets",
          body:
            "After all 20 triples the set holds exactly two answers.\n\nBrute force is correct but checks every combination - O(n³).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[-1, -1, 2], [-1, 0, 1]]",
              sub: "order inside the set does not matter",
            },
          ],
        },
      ],
    },
    {
      id: "fix-one-hash",
      name: "Fix one + hash set",
      tagline: "For each first number, sweep the rest while remembering values in a set - the needed third value is one lookup away.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "result = set()",
        "for i in range(n):",
        "    seen = set()",
        "    for j in range(i+1, n):",
        "        need = -nums[i] - nums[j]",
        "        if need in seen:",
        "            result.add(tuple(sorted((nums[i], nums[j], need))))",
        "        seen.add(nums[j])",
        "return [list(t) for t in result]",
      ],
      code: `def three_sum(nums):
    result = set()
    for i in range(len(nums)):
        seen = set()
        for j in range(i + 1, len(nums)):
            need = -nums[i] - nums[j]
            if need in seen:
                result.add(tuple(sorted((nums[i], nums[j], need))))
            seen.add(nums[j])
    return [list(t) for t in result]`,
      steps: [
        {
          title: "Fix i = 0 and start seen empty",
          body:
            "Fix the first number `nums[i]`, then look for two later numbers that complete the triple. For a pair `(i, j)` the third value must be `need = -nums[i] - nums[j]`.\n\nA set of values already scanned to the right of `i` is enough to answer 'have I seen need?' in one lookup. Start with `i = 0`, `nums[i] = -1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "empty" },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "-1" },
                { name: "need", value: "-nums[i] - nums[j]" },
              ],
            },
          ],
        },
        {
          title: "j = 1 · need = 1 - 0",
          body:
            "`j = 1`, `nums[j] = 0`. Compute the needed partner: `need = -(-1) - 0 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "need = -nums[i] − nums[j]", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "Look 1 up in seen → miss",
          body:
            "`seen` is empty, so `1` is not there. This single set probe replaces a whole inner scan.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "seen", entries: [], emptyHint: "1 not found" },
            {
              kind: "vars",
              items: [
                { name: "need", value: "1" },
                { name: "lookup", value: "miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Remember 0 for later",
          body: "No match, so store the current value: `seen.add(0)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 0: "active", 1: "visited" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "stored", state: "new" }] },
          ],
        },
        {
          title: "j = 2 · need = 1 - 1",
          body:
            "Move `j` to index 2 (`nums[j] = 1`): `need = -(-1) - 1 = 1 - 1 = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 0: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "need = -nums[i] − nums[j]", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "0 is in seen → record (-1, 0, 1)",
          body:
            "`0` was stored one step ago, so `(-1, 0, 1)` is a valid triplet. The matching row turns green and the result set grows.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "found", state: "found" },
                { key: "1", value: "stored", state: "new" },
              ],
            },
            { kind: "hash", label: "result (set)", entries: [{ key: "(-1, 0, 1)", value: "✓", state: "found" }] },
          ],
        },
        {
          title: "j = 4 · need = 1 - (-1)",
          body:
            "`j` reaches index 4 (`nums[j] = -1`). Before it, `j = 3` stored the value 2.\n\nNow `need = -(-1) - (-1) = 1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 0: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "need = -nums[i] − nums[j]", left: "1", op: "−", right: "-1", result: "2" },
          ],
        },
        {
          title: "2 is in seen → record (-1, -1, 2)",
          body: "`2` is present, so `(-1, -1, 2)` is added to the result set.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "2", value: "found", state: "found" },
                { key: "0", value: "stored" },
                { key: "1", value: "stored" },
              ],
            },
            {
              kind: "hash",
              label: "result (set)",
              entries: [
                { key: "(-1, 0, 1)", value: "✓" },
                { key: "(-1, -1, 2)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · need = 0 - (-1)",
          body:
            "Advance to `i = 1` and reset `seen = {}`. At `j = 4`: `need = -(0) - (-1) = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, 0, 1, 2, -1, -4],
              states: { 1: "active", 4: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "need = -nums[i] − nums[j]", left: "0", op: "−", right: "-1", result: "1" },
          ],
        },
        {
          title: "1 found, but the triplet already exists",
          body:
            "`1` is in `seen`, yet the sorted triple `(-1, 0, 1)` was already recorded. The set absorbs it - no duplicate in the answer.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "found", state: "found" },
                { key: "2", value: "stored" },
              ],
            },
            {
              kind: "hash",
              label: "result (set)",
              entries: [
                { key: "(-1, 0, 1)", value: "already there", state: "found" },
                { key: "(-1, -1, 2)", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "added?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Return both triplets",
          body:
            "The remaining `i` values find nothing new. Two loops with O(1) set operations each - O(n²) time, O(n) extra space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[-1, 0, 1], [-1, -1, 2]]",
              sub: "O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort once, fix the smallest number, then squeeze left and right together - each sum tells you which side to move.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "result = []",
        "for i in range(n - 2):",
        "    if i > 0 and nums[i] == nums[i-1]: continue",
        "    left, right = i + 1, n - 1",
        "    while left < right:",
        "        total = nums[i] + nums[left] + nums[right]",
        "        if total < 0: left += 1",
        "        elif total > 0: right -= 1",
        "        else:",
        "            result.append([nums[i], nums[left], nums[right]])",
        "            left += 1; right -= 1",
        "            skip duplicates on both sides",
        "return result",
      ],
      code: `def three_sum(nums):
    nums.sort()
    result = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                result.append([nums[i], nums[left], nums[right]])
                left, right = left + 1, right - 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
                while left < right and nums[right] == nums[right + 1]:
                    right -= 1
    return result`,
      steps: [
        {
          title: "Sort the array",
          body:
            "Sorted: `[-4, -1, -1, 0, 1, 2]`. From here on, moving left raises the sum and moving right lowers it - that is what makes the sweep possible.\n\nNo values are lost, only their original order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [-4, -1, -1, 0, 1, 2] },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "i = 0 · squeeze -1 and 2",
          body:
            "Fix the smallest number `nums[0] = -4`; the other two must sum to `+4`. Put `left` right after `i` and `right` at the end - the widest possible pair.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, -1, 0, 1, 2],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "left", index: 1 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "-4" },
                { name: "need pair sum", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Sum: -4 + -1 + 2",
          body: "Compute the triple before deciding anything: `-4 + (-1) + 2 = -3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, -1, 0, 1, 2],
              states: { 0: "active", 1: "active", 5: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "left", index: 1 },
                { name: "right", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 5, label: "-1 + 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "-4 + -1",
              op: "+",
              right: "2",
              result: "-3",
              verdict: "too-small",
              verdictText: "-3 < 0 → move left right",
            },
          ],
        },
        {
          title: "Too small → left climbs to meet right",
          body:
            "With `-4` fixed, the pair `(-1, 2)` is the biggest possible pair, and it still gives -3. Every other pair is even smaller, so `-4` can never be part of a zero triplet.\n\n`left` keeps moving: sums -3, -2, -1 all stay negative, until `left` reaches `right` and the while loop stops.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, -1, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "left = right", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "sums seen", value: "-3, -2, -1" }, { name: "all < 0", value: "left kept moving" }] },
          ],
        },
        {
          title: "i = 1 · squeeze -1 and 2",
          body:
            "Next i: `nums[1] = -1`, `left = 2`, `right = 5`. The pair `(-1, 2)` now needs to sum to `+1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, -1, 0, 1, 2],
              states: { 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "left", index: 2 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "nums[i]", value: "-1" }, { name: "need pair sum", value: "1" }] },
          ],
        },
        {
          title: "Sum: -1 + -1 + 2",
          body: "Compute: `-1 + (-1) + 2 = 0`. The pair `(-1, 2)` is exactly what `-1` needed.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, -1, 0, 1, 2],
              states: { 1: "active", 2: "active", 5: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "left", index: 2 },
                { name: "right", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 5, label: "-1 + 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "-1 + -1",
              op: "+",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "equals 0 → record",
            },
          ],
        },
        {
          title: "Record [-1, -1, 2], then advance",
          body:
            "Append the triplet, then move both pointers inward: `left = 3`, `right = 4`. The duplicate-skip loops check the neighbours - `0 ≠ -1` and `1 ≠ 2` - so nothing is skipped this time.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, -1, 0, 1, 2],
              states: { 1: "found", 2: "found", 5: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "stack", label: "result", items: [{ value: "[-1, -1, 2]", state: "found" }] },
          ],
        },
        {
          title: "Sum: -1 + 0 + 1",
          body: "New pair: `0 + 1 = 1`, and with `-1` that gives `-1 + 0 + 1 = 0`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, -1, 0, 1, 2],
              states: { 1: "active", 3: "active", 4: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 4, label: "0 + 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "-1 + 0",
              op: "+",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "equals 0 → record",
            },
          ],
        },
        {
          title: "Record [-1, 0, 1] · pointers cross",
          body:
            "Append the second triplet, then `left = 4` and `right = 3` - now `left > right`, so the while loop for `i = 1` ends.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, -1, 0, 1, 2],
              states: { 1: "found", 3: "found", 4: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "right", index: 3 },
                { name: "left", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "stack",
              label: "result",
              items: [
                { value: "[-1, 0, 1]", state: "found" },
                { value: "[-1, -1, 2]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2 is a duplicate → skip",
          body:
            "`nums[2] = -1` equals `nums[1]`. Any triplet starting with this value was already found with `i = 1`, so `continue` jumps to the next i.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, -1, 0, 1, 2],
              states: { 1: "muted", 2: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "nums[i]", value: "-1" }, { name: "nums[i-1]", value: "-1" }, { name: "action", value: "continue", state: "muted" }] },
          ],
        },
        {
          title: "i = 3: 0 + 1 + 2 is too big",
          body:
            "Last i: `nums[3] = 0`, `left = 4`, `right = 5`. The sum `0 + 1 + 2 = 3` is positive, so `right` moves inward to 4 and the pointers meet.\n\nEvery later i would only make the sum larger - the scan is done.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -1, -1, 0, 1, 2],
              states: { 3: "active", 4: "active", 5: "out" },
              pointers: [
                { name: "i", index: 3 },
                { name: "left", index: 4 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "0 + 1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > 0 → move right inward",
            },
          ],
        },
        {
          title: "Return both triplets",
          body:
            "`result` holds `[[-1, -1, 2], [-1, 0, 1]]`.\n\nSorting costs O(n log n) once; the sweep is O(n²) with O(1) extra space - the expected interview solution.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[-1, -1, 2], [-1, 0, 1]]",
              sub: "O(n²) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
