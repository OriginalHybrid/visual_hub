import type { Lesson } from "../../lib/types";

export const validTriangleNumber: Lesson = {
  question: 611,
  statement:
    "Given an integer array `nums`, count how many triplets `i < j < k` can be the three sides of a triangle - that is, every pair of sides sums to more than the remaining side. Sides of length 0 are allowed in the input but can never form a triangle.",
  example: {
    input: "nums = [2, 2, 3, 4]",
    output: "3",
    explanation:
      "The valid triplets are (2, 2, 3), (2, 3, 4) using indices 0, 2, 3 and (2, 3, 4) using indices 1, 2, 3.",
  },
  tags: ["Array", "Two Pointers", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Check every triplet",
      tagline: "Three nested loops, all three inequalities per triplet.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "n, count = len(nums), 0",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        for k in range(j + 1, n):",
        "            a, b, c = nums[i], nums[j], nums[k]",
        "            if a + b > c and a + c > b and b + c > a:",
        "                count += 1",
        "return count",
      ],
      code: `def triangle_number(nums):
    count = 0
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                a, b, c = nums[i], nums[j], nums[k]
                if a + b > c and a + c > b and b + c > a:
                    count += 1
    return count`,
      steps: [
        {
          title: "Four triplets to test",
          body:
            "Every choice of three indices is one candidate. With `n = 4` there are C(4,3) = 4 triplets, visited in index order.\n\n`count` starts at 0. A triplet is accepted only when all three pair sums beat the remaining side.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "triplets", value: "4" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(2,2,3): add each pair",
          body:
            "First triplet: `a = 2, b = 2, c = 3`. A triangle needs each pair to beat the remaining side, so compute all three sums before deciding.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "a + b vs c", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "4 > 3 ✓" },
            { kind: "calc", label: "a + c vs b", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "5 > 2 ✓" },
            { kind: "calc", label: "b + c vs a", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "5 > 2 ✓" },
          ],
        },
        {
          title: "All three hold → count = 1",
          body:
            "Every inequality is true, so the body of the `if` runs: `count += 1` → 1. Then the loops move on to the next triplet.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "(2,2,4): 2 + 2 = 4",
          body:
            "Next triplet: `a = 2, b = 2, c = 4`. The first check is `a + b > c`, so add `2 + 2 = 4` and hold it next to 4.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "active", 1: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "a + b vs c", left: "2", op: "+", right: "2", result: "4", verdict: "too-small", verdictText: "4 > 4 is false" },
          ],
        },
        {
          title: "One false → reject, count stays 1",
          body:
            "`4 > 4` is false, and Python's `and` stops at the first false check - the other two sums are never even computed. The triplet is rejected.\n\nThis is the short-circuit: a single failing inequality is enough.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "a + b > c", value: "false → stop", state: "muted" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "(2,3,4): 2 + 3 = 5",
          body:
            "Third triplet uses indices 0, 2, 3: `a = 2, b = 3, c = 4`. Now `2 + 3 = 5`, and `5 > 4` - the first check passes.\n\nBecause 4 is the largest side here, the other two checks (`2 + 4 > 3` and `3 + 4 > 2`) are automatically true: adding the largest side can only make a sum bigger.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "a + b vs c", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "5 > 4 ✓" },
          ],
        },
        {
          title: "Accepted → count = 2",
          body: "All checks pass, so `count` becomes 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Last triplet (2,3,4) again",
          body:
            "The final triplet uses indices 1, 2, 3 - the same values `2, 3, 4`, so `2 + 3 = 5 > 4` holds once more.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "visited", 1: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "5 > 4 ✓" },
          ],
        },
        {
          title: "count = 3",
          body: "Accepted again: `count` becomes 3. Four triplets were tested, three were valid.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "visited", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The loops finish and the function returns `count = 3`.\n\nCorrect, but every triplet was checked: C(n,3) grows cubically, which is far too slow for large arrays.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "three valid triplets" }],
        },
      ],
    },
    {
      id: "sort-moving-k",
      name: "Sort + moving k",
      tagline: "Sort once; for each pair (i, j) advance a single k pointer that never moves back.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "n, count = len(nums), 0",
        "for i in range(n - 2):",
        "    if nums[i] == 0: continue",
        "    k = i + 2",
        "    for j in range(i + 1, n - 1):",
        "        while k < n and nums[i] + nums[j] > nums[k]:",
        "            k += 1",
        "        count += k - j - 1",
        "return count",
      ],
      code: `def triangle_number(nums):
    nums.sort()
    count = 0
    n = len(nums)
    for i in range(n - 2):
        if nums[i] == 0:
            continue
        k = i + 2
        for j in range(i + 1, n - 1):
            while k < n and nums[i] + nums[j] > nums[k]:
                k += 1
            count += k - j - 1
    return count`,
      steps: [
        {
          title: "Sort, then fix i and j",
          body:
            "After sorting, for a fixed pair `i < j` the candidate third sides `k > j` are in non-decreasing order. A triangle needs `nums[i] + nums[j] > nums[k]`, so the valid `k`s form one prefix `j+1 .. k-1`.\n\n`k` is the first index that fails. It is set to `i + 2` once per `i` - and never reset for `j`, because `nums[i] + nums[j]` only grows as `j` grows.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [2, 2, 3, 4],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }, { name: "k", value: "i + 2 = 2" }] },
          ],
        },
        {
          title: "i = 0, j = 1: sum = 2 + 2",
          body:
            "Compute the pair sum before touching `k`: `2 + 2 = 4`. Every `nums[k]` strictly below 4 forms a triangle with these two sides.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
          ],
        },
        {
          title: "Advance k while 4 > nums[k]",
          body:
            "`nums[2] = 3`: `4 > 3` is true → `k` becomes 3. `nums[3] = 4`: `4 > 4` is false → the while loop stops.\n\nThe sum stays 4; only the compared value changes.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "4 > nums[k]?",
              entries: [
                { key: "nums[2] = 3", value: "4 > 3 → advance", state: "found" },
                { key: "nums[3] = 4", value: "4 > 4 → stop", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "found", 3: "compare" },
              pointers: [{ name: "k", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "Add k − j − 1 = 1 pair",
          body:
            "`k = 3` is the first failing index, so the valid third sides are exactly indices 2 (`3`). `count += k - j - 1` → `3 - 1 - 1 = 1`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counted pair",
              entries: [{ key: "indices (0, 1, 2)", value: "2 + 2 > 3", state: "found" }],
            },
            { kind: "vars", items: [{ name: "k − j − 1", value: "3 − 1 − 1 = 1" }, { name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "j = 2: sum = 2 + 3",
          body:
            "`j` moves to 2 while `k` stays at 3. The pair sum grows: `2 + 3 = 5`.\n\nBecause the sum can only increase with `j`, a `k` that failed before can never become valid again - that is why it is never reset.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "active", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "5 > 4 → k = 4",
          body: "`nums[3] = 4` is smaller than 5, so `k` advances to 4 - past the end - and the while stops.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "5 > nums[k]?",
              entries: [{ key: "nums[3] = 4", value: "5 > 4 → advance", state: "found" }],
            },
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 3: "found" },
              pointers: [{ name: "k", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "k after while", value: "4 = n" }] },
          ],
        },
        {
          title: "Add 1 more → count = 2",
          body: "`count += 4 - 2 - 1 = 1` → 2.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counted pair",
              entries: [{ key: "indices (0, 2, 3)", value: "2 + 3 > 4", state: "found" }],
            },
            { kind: "vars", items: [{ name: "k − j − 1", value: "4 − 2 − 1 = 1" }, { name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1, j = 2: sum = 2 + 3",
          body:
            "A new `i` resets `k` to `i + 2 = 3`. Now `j = 2` and `2 + 3 = 5` again.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "visited", 1: "active", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2 },
                { name: "k", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "5 > 4 → k = 4",
          body: "The same comparison as before: `5 > 4`, so `k` moves to the end.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "5 > nums[k]?",
              entries: [{ key: "nums[3] = 4", value: "5 > 4 → advance", state: "found" }],
            },
            { kind: "vars", items: [{ name: "k after while", value: "4 = n" }] },
          ],
        },
        {
          title: "Add 1 more → count = 3",
          body: "`count += 4 - 2 - 1 = 1` → 3. All `i` values are exhausted.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counted pair",
              entries: [{ key: "indices (1, 2, 3)", value: "2 + 3 > 4", state: "found" }],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return count = 3",
          body:
            "Each `i` scans `j` and `k` forward once, so the work per `i` is linear: O(n²) overall after the O(n log n) sort.\n\nThe `if nums[i] == 0: continue` guard skips zero sides - a side of length 0 can never satisfy a sum inequality.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(1) extra space" }],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Fix the largest side, then squeeze left and right: one comparison counts a whole batch of pairs.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "nums.sort()",
        "count = 0",
        "for largest in range(n - 1, 1, -1):",
        "    left, right = 0, largest - 1",
        "    while left < right:",
        "        total = nums[left] + nums[right]",
        "        if total > nums[largest]:",
        "            count += right - left",
        "            right -= 1",
        "        else:",
        "            left += 1",
        "return count",
      ],
      code: `def triangle_number(nums):
    nums.sort()
    count = 0
    for largest in range(len(nums) - 1, 1, -1):
        left, right = 0, largest - 1
        while left < right:
            total = nums[left] + nums[right]
            if total > nums[largest]:
                count += right - left
                right -= 1
            else:
                left += 1
    return count`,
      steps: [
        {
          title: "Fix the largest side",
          body:
            "In a sorted array every triplet has a well-defined largest side. Fix it by index: `largest = 3` (value 4). The other two sides must come from the left.\n\nPlace `left` at the smallest and `right` just below `largest`. A triangle needs only `nums[left] + nums[right] > nums[largest]` - the other two inequalities are automatic when the largest side is involved.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
                { name: "largest", index: 3 },
              ],
            },
            { kind: "vars", items: [{ name: "largest side", value: "4" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "Add the ends: 2 + 3",
          body:
            "Compute the sum of the two candidate sides: `2 + 3 = 5`. Only then compare it with the largest side.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "active", 2: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
                { name: "largest", index: 3 },
              ],
              connectors: [{ from: 0, to: 2, label: "2 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "5 > 4" },
          ],
        },
        {
          title: "5 > 4 → count 2 pairs at once",
          body:
            "The sum beats 4, so the pair `(left, right)` works. Better: since the array is sorted, every index between `left` and `right - 1` is at least `nums[left]`, so pairing any of them with `right` also beats 4.\n\nThat is `right - left = 2` pairs in one shot: `(0,2)` and `(1,2)`. `count` becomes 2, then `right` moves left.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "right", index: 2, tone: "mint" }, { name: "largest", index: 3 }],
              connectors: [
                { from: 0, to: 2, label: "2+3 > 4", tone: "mint" },
                { from: 1, to: 2, label: "2+3 > 4", tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "right − left", value: "2 − 0 = 2" }, { name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "right = 1",
          body:
            "After counting, `right -= 1` → 1. Now the candidate sides are `nums[0] = 2` and `nums[1] = 2`, with the same largest side 4.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 2: "visited" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
                { name: "largest", index: 3 },
              ],
            },
          ],
        },
        {
          title: "Now 2 + 2 = 4",
          body:
            "Compute the new sum: `2 + 2 = 4`. Compare with 4 - it is not greater.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "active", 1: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
                { name: "largest", index: 3 },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 2", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "too-small", verdictText: "4 > 4 is false" },
          ],
        },
        {
          title: "Not greater → left += 1",
          body:
            "`4 > 4` fails, so `right` is not the problem - the sum is too small and must grow. The only way is a bigger small side: `left += 1` → 1.\n\nNow `left == right`, so the while loop ends for this largest side.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "left = right", index: 1 }, { name: "largest", index: 3 }],
            },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "right", value: "1" }] },
          ],
        },
        {
          title: "Largest side → index 2 (value 3)",
          body:
            "`largest` decrements to 2 (value 3) and the two pointers restart at 0 and 1. Every triplet whose largest side is 4 has already been counted.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 3: "visited" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
                { name: "largest", index: 2 },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Add: 2 + 2 vs 3",
          body:
            "`2 + 2 = 4`, and `4 > 3` - this pair works.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
                { name: "largest", index: 2 },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 2", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "4 > 3" },
          ],
        },
        {
          title: "count += 1 → 3",
          body:
            "`count += right - left = 1` → 3, then `right` becomes 0, so `left < right` fails and both loops are done.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "right − left", value: "1 − 0 = 1" }, { name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return count = 3",
          body:
            "The largest side visits n − 2 values, and each visit moves `left` or `right` one step - at most n moves. That is O(n²) after sorting, with O(1) extra space.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
