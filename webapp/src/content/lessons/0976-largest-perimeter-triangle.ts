import type { Lesson } from "../../lib/types";

export const largestPerimeterTriangle: Lesson = {
  question: 976,
  statement:
    "Given an integer array `nums`, return the largest perimeter of a triangle with a non-zero area that can be built from three of these lengths. If no triangle can be formed, return 0. For three sides sorted as `a ≤ b ≤ c`, a triangle exists exactly when `a + b > c`.",
  example: {
    input: "nums = [2,1,2]",
    output: "5",
    explanation: "The sides 2, 2 and 1 form a triangle because 1 + 2 > 2. The perimeter is 2 + 2 + 1 = 5.",
  },
  tags: ["Array", "Math", "Sorting", "Greedy"],
  approaches: [
    {
      id: "every-triple",
      name: "Every triple",
      tagline: "Try all sets of three sides and keep the best valid perimeter.",
      time: "O(n³)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    for j in i+1..n-1:",
        "        for k in j+1..n-1:",
        "            a, b, c = nums[i], nums[j], nums[k]",
        "            if a + b > c and a + c > b and b + c > a:",
        "                best = max(best, a + b + c)",
        "return best",
      ],
      code: `def largest_perimeter(nums):
    n = len(nums)
    best = 0
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                a, b, c = nums[i], nums[j], nums[k]
                if a + b > c and a + c > b and b + c > a:
                    best = max(best, a + b + c)
    return best`,
      steps: [
        {
          title: "Three loops, best = 0",
          body:
            "A triangle is just three sides, so the most literal solution tries **every set of three different indexes** `i < j < k`.\n\nHere `n = 3`, so there is exactly one triple to check: `(2, 1, 2)`. `best` remembers the largest perimeter found so far.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "triples", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Read the sides: a=2, b=1, c=2",
          body:
            "Pull the three values out of the array: `a = nums[i] = 2`, `b = nums[j] = 1`, `c = nums[k] = 2`.\n\nNothing is checked yet - these are just the three numbers the triangle test needs.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "1" },
                { name: "c", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Check a + b > c: 2 + 1 vs 2",
          body:
            "A triangle needs **every pair** of sides to beat the third one, because the values are not sorted and any of them could be the long side.\n\nFirst check: `a + b = 2 + 1 = 3`, and `3 > 2` holds.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2 },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "3 > 2 ✓" },
          ],
        },
        {
          title: "The other two checks also pass",
          body:
            "`a + c = 2 + 2 = 4 > 1 = b` and `b + c = 1 + 2 = 3 > 2 = a`.\n\nAll three inequalities hold, so these sides really close into a triangle.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1 },
                { name: "k", index: 2 },
              ],
              connectors: [
                { from: 0, to: 2, label: "2 + 2", tone: "amber" },
                { from: 1, to: 2, label: "1 + 2", tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4", verdict: "match", verdictText: "4 > 1 ✓" },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "3 > 2 ✓" },
          ],
        },
        {
          title: "Valid → best = 2 + 1 + 2 = 5",
          body:
            "The triangle is valid, so its perimeter is a candidate: `a + b + c = 2 + 1 + 2 = 5`.\n\n`best` jumps from 0 to 5.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "perimeter = (a + b) + c", left: "3", op: "+", right: "2", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "No more triples → return 5",
          body:
            "The loops have nothing left to try, so return `best = 5`.\n\nWorst case this checks C(n, 3) triples - for `n = 100` that is 161,700 sets, each with up to three additions. Sorting first will let us skip almost all of them.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "2 + 2 + 1" },
          ],
        },
      ],
    },
    {
      id: "sort-slide",
      name: "Sort + best window",
      tagline: "Sort once, then only three neighbors can form the best triangle - keep the largest valid window.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "sort nums ascending",
        "best = 0",
        "for i in 0..n-3:",
        "    a, b, c = nums[i], nums[i+1], nums[i+2]",
        "    if a + b > c:",
        "        best = max(best, a + b + c)",
        "return best",
      ],
      code: `def largest_perimeter(nums):
    nums.sort()
    best = 0
    for i in range(len(nums) - 2):
        a, b, c = nums[i], nums[i + 1], nums[i + 2]
        if a + b > c:
            best = max(best, a + b + c)
    return best`,
      steps: [
        {
          title: "Sort first: [2, 3, 3, 6]",
          body:
            "After sorting, every window satisfies `a ≤ b ≤ c`, so only **one** inequality matters: `a + b > c`. The other two are automatic because `c` is the largest side.\n\nThis trace uses `[3, 6, 2, 3]` - a longer array where something actually gets rejected.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [2, 3, 3, 6],
              caption: "sorted from [3, 6, 2, 3]",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Window 0: a=2, b=3, c=3",
          body:
            "Slide a window of three across the sorted array, left to right. The first window is `[2, 3, 3]`.\n\nThe plan for each window: compute `a + b`, compare it with `c`, and keep the best perimeter seen.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1 },
                { name: "c", index: 2 },
              ],
            },
          ],
        },
        {
          title: "Compute 2 + 3 = 5",
          body: "First just add the two shorter sides - no decision yet: `a + b = 2 + 3 = 5`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 0: "active", 1: "compare", 2: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1 },
                { name: "c", index: 2 },
              ],
              connectors: [{ from: 0, to: 1, label: "2 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "5 > 3 → triangle, best = 8",
          body:
            "`5` beats the longest side `3`, so `[2, 3, 3]` forms a triangle. Its perimeter is `5 + 3 = 8`.\n\n`best` becomes 8.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "5 > 3 ✓" },
            { kind: "calc", label: "perimeter", left: "5", op: "+", right: "3", result: "8" },
            { kind: "vars", items: [{ name: "best", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Window 1: a=3, b=3, c=6",
          body: "Shift the window one step right: `[3, 3, 6]` - the three largest values in the array.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 1: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "a", index: 1 },
                { name: "b", index: 2 },
                { name: "c", index: 3 },
              ],
            },
          ],
        },
        {
          title: "Compute 3 + 3 = 6",
          body: "`a + b = 3 + 3 = 6` - now compare it with `c = 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 1: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "a", index: 1 },
                { name: "b", index: 2 },
                { name: "c", index: 3 },
              ],
              connectors: [{ from: 1, to: 2, label: "3 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "6 > 6 is false → skip",
          body:
            "The sum must be **strictly** greater. `6 = 6` means the three sides flatten into a line - a triangle with zero area - so this window is rejected and `best` stays 8.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 1: "active", 2: "active", 3: "compare" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "too-small", verdictText: "6 is not > 6 ✗" },
            { kind: "vars", items: [{ name: "best", value: "8" }] },
          ],
        },
        {
          title: "Return best = 8",
          body:
            "No windows remain. The best valid perimeter was 8 from `[2, 3, 3]`.\n\nWhy checking only neighbors is enough: any valid triangle can be nudged to consecutive positions without shrinking, so the best one always appears as three neighbors.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "answer", label: "return", value: "8", sub: "2 + 3 + 3" },
          ],
        },
      ],
    },
    {
      id: "sort-greedy",
      name: "Sort + first from the top",
      tagline: "Walk triples from the largest end; the first one that closes is the answer.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "sort nums ascending",
        "for i from n-3 down to 0:",
        "    a, b, c = nums[i], nums[i+1], nums[i+2]",
        "    if a + b > c:",
        "        return a + b + c",
        "return 0",
      ],
      code: `def largest_perimeter(nums):
    nums.sort()
    for i in reversed(range(len(nums) - 2)):
        a, b, c = nums[i], nums[i + 1], nums[i + 2]
        if a + b > c:
            return a + b + c
    return 0`,
      steps: [
        {
          title: "Sort, then start at the top",
          body:
            "Sort ascending again, but this time start with the **largest** triple: `i = n - 3 = 1`, so the window is the last three values.\n\nThe claim we verify on the way: the first valid window found while walking left is the best possible.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [2, 3, 3, 6],
              states: { 1: "active", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 1 }],
              caption: "sorted from [3, 6, 2, 3]",
            },
          ],
        },
        {
          title: "Top triple: 3, 3, 6",
          body: "Read the sides: `a = nums[1] = 3`, `b = nums[2] = 3`, `c = nums[3] = 6` - the three largest values in the array.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 1: "active", 2: "compare", 3: "compare" },
              pointers: [
                { name: "a", index: 1 },
                { name: "b", index: 2 },
                { name: "c", index: 3 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "3" },
                { name: "b", value: "3" },
                { name: "c", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Compute 3 + 3 = 6",
          body: "Add the two shorter sides before deciding anything: `a + b = 3 + 3 = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 1: "active", 2: "compare", 3: "compare" },
              connectors: [{ from: 1, to: 2, label: "3 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "6 > 6 fails → drop 6",
          body:
            "`6` is not greater than `6`, so this triple is degenerate. Now the key argument: `6` is the **largest side in the whole array**, so every other pair sums to at most `3 + 3 = 6` - nothing can ever beat it.\n\n`6` is useless forever: discard it and move the window left.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why discarding is safe",
            text: "If the two largest remaining sides cannot beat c, no smaller pair can either - every triangle containing c is impossible.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 1: "active", 2: "active", 3: "out" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "too-small", verdictText: "6 > 6 is false" },
          ],
        },
        {
          title: "Next window: 2, 3, 3",
          body: "The window shifts one step left: `[2, 3, 3]`. These are now the three largest sides that are still in play.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "out" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1 },
                { name: "c", index: 2 },
              ],
            },
          ],
        },
        {
          title: "Compute 2 + 3 = 5",
          body: "`a + b = 2 + 3 = 5` - compare it with `c = 3` in the next step.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "out" },
              connectors: [{ from: 0, to: 1, label: "2 + 3", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "5 > 3 → return 8",
          body:
            "`5 > 3`, so this triple closes. Return its perimeter immediately: `2 + 3 + 3 = 8`.\n\nNothing larger exists: everything containing `6` was impossible, and these are the largest three of the rest.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "5 > 3 ✓" },
            { kind: "calc", label: "perimeter", left: "5", op: "+", right: "3", result: "8" },
            { kind: "answer", label: "return", value: "8", sub: "2 + 3 + 3" },
          ],
        },
      ],
    },
  ],
};
