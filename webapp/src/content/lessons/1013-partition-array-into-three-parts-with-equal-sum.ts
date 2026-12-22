import type { Lesson } from "../../lib/types";

export const partitionArrayIntoThreeParts: Lesson = {
  question: 1013,
  statement:
    "Given an integer array `arr`, return `true` if it can be partitioned into three non-empty contiguous parts whose sums are all equal, and `false` otherwise.",
  example: {
    input: "arr = [0,2,1,-6,6,-7,9,1,2,0,1]",
    output: "true",
    explanation: "The parts [0,2,1], [-6,6,-7,9,1] and [2,0,1] each sum to 3.",
  },
  tags: ["Array", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every pair of cut positions and compare the three slice sums.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "n = len(arr)",
        "for i in 0..n-3:",
        "    for j in i+2..n-1:",
        "        first = sum(arr[:i+1])",
        "        middle = sum(arr[i+1:j])",
        "        last = sum(arr[j:])",
        "        if first == middle == last:",
        "            return True",
        "return False",
      ],
      code: `def can_three_parts_equal_sum(arr):
    n = len(arr)
    for i in range(n - 2):
        for j in range(i + 2, n):
            first = sum(arr[:i + 1])
            middle = sum(arr[i + 1:j])
            last = sum(arr[j:])
            if first == middle == last:
                return True
    return False`,
      steps: [
        {
          title: "Two cuts, three parts",
          body:
            "A partition is decided by two cut indexes `i < j`: part 1 is `arr[0..i]`, part 2 is `arr[i+1..j-1]`, part 3 is `arr[j..]`. All three parts must be non-empty, so `j` starts at `i + 2`.\n\nThe loops try every legal pair - the first one is `i = 0, j = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
              caption: "part 1 = [0..i], part 2 = [i+1..j-1] (window), part 3 = [j..]",
            },
            { kind: "vars", items: [{ name: "n", value: "11" }] },
          ],
        },
        {
          title: "Sum the slices: 0, 2, 7",
          body:
            "For `i = 0, j = 2` the parts are `[0]`, `[2]` and `[1,-6,6,-7,9,1,2,0,1]`. Compute all three sums before comparing anything: `0`, `2`, and `7`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "0" },
                { name: "middle", value: "2" },
                { name: "last", value: "7" },
              ],
            },
          ],
        },
        {
          title: "0 ≠ 2 → next pair",
          body:
            "The comparison `first == middle` is already false, so this pair cannot be a partition. `j` advances and the slices are summed again.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "0", op: "==", right: "2", result: "False", verdictText: "not equal - reject" },
          ],
        },
        {
          title: "i = 2: first slice reaches 3",
          body:
            "Every `j` with `i = 0` or `i = 1` fails, so the outer loop advances. With `i = 2`, part 1 is `arr[0..2] = [0,2,1]` and its sum is `0 + 2 + 1 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "0 + 2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "j = 4: middle = -6 → reject",
          body:
            "With `i = 2` fixed, the first `j` is 4: part 2 is `arr[3..3] = [-6]`. Compare it with the first sum: `3` vs `-6` - different, so the pair is rejected before the last part even matters.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "3" },
                { name: "middle", value: "-6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "j = 8: middle = 3, last = 3",
          body:
            "Keep sliding `j`. At `j = 8`: middle = `arr[3..7]` = -6 + 6 - 7 + 9 + 1 = 3, and last = `arr[8..10]` = 2 + 0 + 1 = 3.\n\nNow all three sums are 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 8: "active", 9: "active", 10: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 8, tone: "mint" },
              ],
              window: { from: 3, to: 7 },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "3" },
                { name: "middle", value: "3", state: "found" },
                { name: "last", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "3 = 3 = 3 → return True",
          body:
            "All three sums are equal, so the array really splits into `[0,2,1]`, `[-6,6,-7,9,1]` and `[2,0,1]`. Return `True` immediately - later pairs are never tried.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "all three parts equal",
            },
            { kind: "answer", label: "return", value: "True", sub: "[0,2,1] · [-6,6,-7,9,1] · [2,0,1]" },
          ],
        },
      ],
    },
    {
      id: "prefix-cuts",
      name: "Prefix sums + two cuts",
      tagline: "Turn every slice sum into a subtraction, then look up the two cut positions.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "total = sum(arr)",
        "if total % 3 != 0: return False",
        "target = total // 3",
        "prefix[i] = sum of arr[0..i-1]",
        "cut1 = first i >= 1 with prefix[i] == target",
        "if cut1 is None: return False",
        "for j in cut1+1..n-1:",
        "    if prefix[j] == 2 * target: return True",
        "return False",
      ],
      code: `def can_three_parts_equal_sum(arr):
    total = sum(arr)
    if total % 3 != 0:
        return False
    target = total // 3
    prefix = [0]
    for x in arr:
        prefix.append(prefix[-1] + x)
    cut1 = -1
    for i in range(1, len(arr) - 1):
        if prefix[i] == target:
            cut1 = i
            break
    if cut1 == -1:
        return False
    for j in range(cut1 + 1, len(arr)):
        if prefix[j] == 2 * target:
            return True
    return False`,
      steps: [
        {
          title: "Total first: 9",
          body:
            "Add the whole array once: 0 + 2 + 1 - 6 + 6 - 7 + 9 + 1 + 2 + 0 + 1 = 9.\n\nEvery part must sum to the same value, so each one would have to be 9 / 3 = 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1],
            },
            { kind: "vars", items: [{ name: "total", value: "9" }] },
          ],
        },
        {
          title: "target = 9 // 3 = 3",
          body:
            "9 is divisible by 3, so a split is possible in principle and `target = 3`. If the total were not divisible by 3 we would return `False` right here.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "target = total // 3", left: "9", op: "÷", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "target", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Build the prefix sums",
          body:
            "`prefix[i]` is the sum of the first `i` elements, so `prefix[0] = 0` and the last value is the total, 9. With this table every slice sum becomes one subtraction: `arr[a..b] = prefix[b+1] - prefix[a]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 2, 3, -3, 3, -4, 5, 6, 8, 8, 9],
              caption: "prefix[i] = arr[0] + ... + arr[i-1]",
            },
          ],
        },
        {
          title: "First cut where prefix = 3",
          body:
            "Scan the prefix table left to right: 0, 0, 2, 3 - at index 3 we hit the target. `cut1 = 3` means part 1 is `arr[0..2]` and sums to 3.\n\nIf no index matched we would return `False`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 2, 3, -3, 3, -4, 5, 6, 8, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "cut1", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "cut1", value: "3", state: "found" },
                { name: "part 1", value: "arr[0..2] = 3" },
              ],
            },
          ],
        },
        {
          title: "Now look for 2 × target = 6",
          body:
            "Part 1 is fixed at 3, so the second cut `j` needs `prefix[j] = 6`: then part 2 is `6 - 3 = 3` and part 3 is the rest, `9 - 6 = 3`.\n\nScan `j` from `cut1 + 1 = 4`: prefix values -3, 3, -4, 5 ... no 6 yet.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 2, 3, -3, 3, -4, 5, 6, 8, 8, 9],
              states: { 3: "found", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
              pointers: [
                { name: "cut1", index: 3, tone: "mint" },
                { name: "j", index: 7 },
              ],
            },
            { kind: "vars", items: [{ name: "2 × target", value: "6" }] },
          ],
        },
        {
          title: "prefix[8] = 6 → return True",
          body:
            "At `j = 8` the prefix is 6: part 2 = 6 - 3 = 3 and part 3 = 9 - 6 = 3. All three parts are equal, so return `True`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 0, 2, 3, -3, 3, -4, 5, 6, 8, 8, 9],
              states: { 3: "found", 8: "found" },
              pointers: [
                { name: "cut1", index: 3, tone: "mint" },
                { name: "j", index: 8, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "−",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "part 2 = 3, and part 3 = 9 − 6 = 3",
            },
            { kind: "answer", label: "return", value: "True", sub: "prefix cuts at 3 and 8" },
          ],
        },
      ],
    },
    {
      id: "running-sum",
      name: "Running sum",
      tagline: "Walk once, reset the running sum every time it hits a third of the total.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(arr)",
        "if total % 3 != 0: return False",
        "target = total // 3",
        "parts, curr = 0, 0",
        "for x in arr:",
        "    curr += x",
        "    if curr == target:",
        "        parts += 1",
        "        curr = 0",
        "return parts >= 3",
      ],
      code: `def can_three_parts_equal_sum(arr):
    total = sum(arr)
    if total % 3 != 0:
        return False
    target = total // 3
    parts, curr = 0, 0
    for x in arr:
        curr += x
        if curr == target:
            parts += 1
            curr = 0
    return parts >= 3`,
      steps: [
        {
          title: "target = 9 // 3 = 3",
          body:
            "The total is 9 and it is divisible by 3, so each part must sum to exactly 3. Instead of choosing cuts up front, walk once and close a part every time the running sum hits 3.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "target = total // 3", left: "9", op: "÷", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "parts", value: "0" },
                { name: "curr", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Add 0 then 2: curr = 2",
          body:
            "`curr` accumulates the current part. Add `arr[0] = 0` (still 0), then `arr[1] = 2` → `curr = 2`.\n\n`2 ≠ 3`, so the part is not finished yet.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "curr", value: "2" }] },
          ],
        },
        {
          title: "curr = 2 + 1 = 3 → target hit",
          body:
            "Add `arr[2] = 1`: `curr = 2 + 1 = 3`, exactly the target. That is the signal to close the current part.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "x", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "equals target 3",
            },
          ],
        },
        {
          title: "Part 1: parts = 1, curr = 0",
          body:
            "The part `[0,2,1]` is complete: increment `parts` and reset `curr` to 0 so the next part starts fresh.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "parts", value: "1", state: "found" },
                { name: "curr", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Middle part: curr climbs back to 3",
          body:
            "Keep adding: -6 → 0 → -7 → 2 → 3. The running sum wanders (even negative) but it lands on 3 again after `arr[7] = 1`.\n\nThat closes part 2, `[-6,6,-7,9,1]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "compare" },
              pointers: [{ name: "x", index: 7 }],
              window: { from: 3, to: 7 },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "target again" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "-6 → 0 → -7 → 2 → 3" },
                { name: "parts", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last part: 2 + 0 + 1 = 3",
          body:
            "After the reset, add the final three values: `2 + 0 + 1 = 3`. The third part also hits the target, so `parts` becomes 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1],
              states: { 8: "compare", 9: "compare", 10: "compare" },
              pointers: [{ name: "x", index: 10 }],
              window: { from: 8, to: 10 },
            },
            {
              kind: "calc",
              left: "2 + 0",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "equals target 3",
            },
            { kind: "vars", items: [{ name: "parts", value: "3", state: "found" }] },
          ],
        },
        {
          title: "parts = 3 ≥ 3 → return True",
          body:
            "Three disjoint consecutive groups each summed to 3, so the split exists. Anything left after the third group must sum to 0 (the total is exactly 3 × target), which is why `parts >= 3` is the right test.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "3 parts of 3" }],
        },
      ],
    },
  ],
};
