import type { Lesson } from "../../lib/types";

export const intersectionOfTwoArraysII: Lesson = {
  question: 350,
  statement:
    "Given two integer arrays `nums1` and `nums2`, return their intersection as an array. Each element in the result must appear as many times as it shows up in **both** arrays, and the result may be in any order.",
  example: {
    input: "nums1 = [1, 2, 2, 1], nums2 = [2, 2]",
    output: "[2, 2]",
    explanation: "2 appears twice in nums1 and twice in nums2, so it appears twice in the result.",
  },
  tags: ["Array", "Hash Table", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "match-and-cross-out",
      name: "Brute force: match and cross out",
      tagline: "For each number in nums1, scan nums2 for an unused twin.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "res = []",
        "used = [False] * len(nums2)",
        "for x in nums1:",
        "    for j in range(len(nums2)):",
        "        if not used[j] and nums2[j] == x:",
        "            res.append(x)",
        "            used[j] = True",
        "            break",
        "return res",
      ],
      code: `def intersect(nums1, nums2):
    res = []
    used = [False] * len(nums2)
    for x in nums1:
        for j in range(len(nums2)):
            if not used[j] and nums2[j] == x:
                res.append(x)
                used[j] = True
                break
    return res`,
      steps: [
        {
          title: "Set up res and used",
          body:
            "Every cell of `nums2` may be matched at most once, so each position gets a `used` flag. A value from `nums1` can only pair with an **unused** cell holding the same value.\n\n`nums1` drives the outer loop, `nums2` the inner scan.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2, 2, 1] },
            { kind: "array", label: "nums2", values: [2, 2] },
            {
              kind: "vars",
              items: [
                { name: "res", value: "[]" },
                { name: "used", value: "[False, False]" },
              ],
            },
          ],
        },
        {
          title: "x = 1: no twin in nums2",
          body:
            "Take `x = nums1[0] = 1`. Scan `nums2`: at `j = 0`, `used[0]` is False but `2 != 1`; at `j = 1`, `used[1]` is False but `2 != 1`.\n\nBoth comparisons fail, so nothing is appended - `x` simply moves on.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "nums2[j] == x", value: "false twice" },
              ],
            },
          ],
        },
        {
          title: "x = 2: nums2[0] matches",
          body:
            "Next `x = nums1[1] = 2`. At `j = 0`: `used[0]` is False and `nums2[0] == 2 == x`, so the condition is true.\n\nThe check happens first - nothing has been written yet.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "compare", 1: "muted" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "used[0]", value: "False" },
                { name: "nums2[0] == x", value: "2 == 2 → true" },
              ],
            },
          ],
        },
        {
          title: "Append 2, mark cell 0 used",
          body:
            "The match is consumed: append `2` to `res`, flip `used[0]` to True, then `break` out of the inner scan.\n\nCell 0 can never be matched again - that is exactly what keeps duplicate counts honest.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "found", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "res", value: "[2]", state: "new" },
                { name: "used", value: "[True, False]" },
              ],
            },
          ],
        },
        {
          title: "Next 2: skip the used cell",
          body:
            "The third element is `2` again. At `j = 0` the test `not used[0]` is already false - that cell was consumed - so we move to `j = 1` **without comparing values**.\n\nThere `used[1]` is False and `nums2[1] == 2`, so this one matches.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "used[0]", value: "True → skip" },
                { name: "used[1]", value: "False" },
                { name: "2 == 2", value: "true" },
              ],
            },
          ],
        },
        {
          title: "Append the second 2",
          body:
            "The same two writes: `res` becomes `[2, 2]` and `used` becomes `[True, True]`.\n\nNow every cell of `nums2` has been consumed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "res", value: "[2, 2]", state: "new" },
                { name: "used", value: "[True, True]" },
              ],
            },
          ],
        },
        {
          title: "Last 1: everything is used",
          body:
            "For the final `x = 1` both cells are already used, so the inner scan finds nothing and `res` stays `[2, 2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "out", 1: "out" },
            },
          ],
        },
        {
          title: "Return [2, 2]",
          body:
            "The outer loop ends and `res` is returned. Correct - but the nested loops touch `nums2` once per element of `nums1`: that product is the O(m · n) cost.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 2]", sub: "any order is accepted" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort both arrays, then walk them together - the smaller front value can always be discarded.",
      time: "O(m log m + n log n)",
      space: "O(1) extra (sorts in place)",
      pseudocode: [
        "nums1.sort(); nums2.sort()",
        "i = j = 0",
        "res = []",
        "while i < len(nums1) and j < len(nums2):",
        "    if nums1[i] < nums2[j]:",
        "        i += 1",
        "    elif nums1[i] > nums2[j]:",
        "        j += 1",
        "    else:",
        "        res.append(nums1[i])",
        "        i += 1; j += 1",
        "return res",
      ],
      code: `def intersect(nums1, nums2):
    nums1.sort()
    nums2.sort()
    i = j = 0
    res = []
    while i < len(nums1) and j < len(nums2):
        if nums1[i] < nums2[j]:
            i += 1
        elif nums1[i] > nums2[j]:
            j += 1
        else:
            res.append(nums1[i])
            i += 1
            j += 1
    return res`,
      steps: [
        {
          title: "Sort both arrays",
          body:
            "Sorting puts equal values next to each other, so equal values can only meet at the two pointers.\n\n`nums1 = [1, 1, 2, 2]`, `nums2 = [2, 2]`, with `i` and `j` starting at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums1 (sorted)",
              values: [1, 1, 2, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2 (sorted)",
              values: [2, 2],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "res", value: "[]" }] },
          ],
        },
        {
          title: "Compare 1 and 2",
          body:
            "Look at the two front values only: `nums1[i] = 1` and `nums2[j] = 2`.\n\nCompute the comparison before acting on it: `1 < 2` is true.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums1[i]", value: "1" },
                { name: "nums2[j]", value: "2" },
                { name: "1 < 2", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1 is too small → i = 1",
          body:
            "Since `nums1[i] < nums2[j]`, the value 1 is smaller than **every** remaining value of `nums2` - it can never be matched. Discard it by moving `i`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Compare again: 1 and 2",
          body:
            "The new front of `nums1` is another 1. The computation is unchanged: `1 < 2` is true, so this 1 is discarded too.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums1[i]", value: "1" },
                { name: "nums2[j]", value: "2" },
                { name: "1 < 2", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: both fronts are 2",
          body:
            "Now `nums1[2] = 2` and `nums2[0] = 2`. Check the branches in order: `2 < 2` is false, `2 > 2` is false - so the `else` branch runs.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "2 < 2", value: "false" },
                { name: "2 > 2", value: "false" },
                { name: "branch", value: "else", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Collect 2, advance both",
          body:
            "Equal values are part of the intersection: append `2`, then move both pointers so neither side reuses the cell.\n\n`res = [2]`, `i = 3`, `j = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "res", value: "[2]", state: "new" }] },
          ],
        },
        {
          title: "Compare 2 and 2 again",
          body:
            "Same story: `2 < 2` and `2 > 2` are both false, so the `else` branch is entered once more.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Collect the last 2 → pointers run out",
          body:
            "Append the second `2`: `res = [2, 2]`, `i = 4`, `j = 2`. Both indexes are now past the end, so the `while` condition ends the loop.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out", 1: "out", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "res", value: "[2, 2]", state: "new" },
                { name: "i, j", value: "4, 2 → both ended" },
              ],
            },
          ],
        },
        {
          title: "Return [2, 2]",
          body:
            "Each comparison discards one value forever, so the walk is O(m + n) after sorting.\n\nIf `nums1` were tiny compared to `nums2` (and memory limited), binary-searching each element of the small array in the big one would be the better follow-up: O(m log n).",
          pseudoLine: 12,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "The follow-up",
            text: "Already sorted? Skip the sort. One array much smaller? Binary search each element of the smaller array in the larger one. Elements on disk? Sort each chunk, then k-way merge.",
          },
          visual: [
            {
              kind: "array",
              label: "res",
              values: [2, 2],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 2]", sub: "O(m log m + n log n) with the sort" },
          ],
        },
      ],
    },
    {
      id: "count-first",
      name: "Count with a hash map",
      tagline: "Tally the smaller array once, then walk the other: every hit takes one from the tally.",
      time: "O(m + n)",
      space: "O(min(m, n))",
      pseudocode: [
        "if len(nums1) > len(nums2): swap    # tally the smaller array",
        "count = {}",
        "for x in nums1:",
        "    count[x] = count.get(x, 0) + 1",
        "res = []",
        "for x in nums2:",
        "    if count.get(x, 0) > 0:",
        "        res.append(x)",
        "        count[x] -= 1",
        "return res",
      ],
      code: `def intersect(nums1, nums2):
    if len(nums1) > len(nums2):
        nums1, nums2 = nums2, nums1
    count = {}
    for x in nums1:
        count[x] = count.get(x, 0) + 1
    res = []
    for x in nums2:
        if count.get(x, 0) > 0:
            res.append(x)
            count[x] -= 1
    return res`,
      steps: [
        {
          title: "Set up with the second sample",
          body:
            "This trace follows `nums1 = [4, 9, 5]`, `nums2 = [9, 4, 9, 8, 4]` - it contains a repeat and a value missing from `nums1`, so every branch fires.\n\nFirst the swap guard: 3 is not greater than 5, so the arrays stay as they are. We will tally the smaller one.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums1", values: [4, 9, 5] },
            { kind: "array", label: "nums2", values: [9, 4, 9, 8, 4] },
            {
              kind: "vars",
              items: [
                { name: "len(nums1)", value: "3" },
                { name: "len(nums2)", value: "5" },
                { name: "swap?", value: "3 > 5 → no" },
              ],
            },
          ],
        },
        {
          title: "Tally nums1: {4: 1, 9: 1, 5: 1}",
          body:
            "Walk `nums1` and bump a counter per value: `count[4] = 1`, `count[9] = 1`, `count[5] = 1`.\n\nThe map now says how many copies of each value we are allowed to give away.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [4, 9, 5],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4", value: "1" },
                { key: "9", value: "1" },
                { key: "5", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 9: tally is 1",
          body:
            "Start walking `nums2`. For `x = 9`, look up `count.get(9, 0)` - the key exists, so it returns `1`.\n\nCompute the test before acting: `1 > 0` is true, so this 9 can be collected.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [9, 4, 9, 8, 4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4", value: "1" },
                { key: "9", value: "1", state: "found" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "1 > 0", value: "true", state: "found" }] },
          ],
        },
        {
          title: "Collect 9, tally 1 → 0",
          body:
            "Append `9` to `res` and spend one copy: `count[9] = 1 - 1 = 0`.\n\nFrom now on a 9 in `nums2` will find nothing left to take.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4", value: "1" },
                { key: "9", value: "0", state: "active" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "calc", label: "count[9]", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "res", value: "[9]", state: "new" }] },
          ],
        },
        {
          title: "x = 4: tally is 1",
          body:
            "Next `x = 4`: `count.get(4, 0) = 1`, and `1 > 0` is true. The lookup is computed first; the append comes next.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [9, 4, 9, 8, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4", value: "1", state: "found" },
                { key: "9", value: "0" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "1 > 0", value: "true", state: "found" }] },
          ],
        },
        {
          title: "Collect 4, tally 1 → 0",
          body:
            "Append `4` and decrement: `count[4] = 0`. `res` is now `[9, 4]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4", value: "0", state: "active" },
                { key: "9", value: "0" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "calc", label: "count[4]", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "res", value: "[9, 4]", state: "new" }] },
          ],
        },
        {
          title: "Second 9: tally is 0 → skip",
          body:
            "The next `x` is 9 again. The key exists, but its value is `0`, and `0 > 0` is false.\n\nSo the append is **not** executed - the duplicate is skipped because the tally ran out.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [9, 4, 9, 8, 4],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4", value: "0" },
                { key: "9", value: "0 → skip", state: "muted" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "0 > 0", value: "false" }, { name: "res", value: "[9, 4]" }] },
          ],
        },
        {
          title: "x = 8: the key is missing",
          body:
            "8 was never counted, so `count.get(8, 0)` returns the default `0` - the second argument is exactly what avoids a KeyError.\n\n`0 > 0` is false, so 8 is skipped too.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [9, 4, 9, 8, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "4", value: "0" },
                { key: "9", value: "0" },
                { key: "5", value: "1" },
                { key: "8", value: "missing → 0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return [9, 4]",
          body:
            "The last 4 also reads `count[4] = 0` and is skipped, so the loop ends with `res = [9, 4]`.\n\nEach array is scanned once and every lookup is O(1) on average - O(m + n) total, the best of the three approaches.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [
                { key: "4", value: "0" },
                { key: "9", value: "0" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "[9, 4]", sub: "[4, 9] is the same answer in another order" },
          ],
        },
      ],
    },
  ],
};
