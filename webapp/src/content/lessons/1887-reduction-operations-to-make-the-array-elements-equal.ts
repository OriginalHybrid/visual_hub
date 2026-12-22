import type { Lesson } from "../../lib/types";

export const reductionOperations: Lesson = {
  question: 1887,
  statement:
    "You are given an integer array `nums`. In one operation, take the largest value, find the next largest value that is strictly smaller, and reduce the largest value to it. Return the number of operations needed to make every element equal.",
  example: {
    input: "nums = [5,1,3]",
    output: "3",
    explanation: "5 → 3, then 3 → 1 twice: [5,1,3] → [3,1,3] → [1,1,3] → [1,1,1].",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate the operations",
      tagline: "Do literally what the statement says: shrink the largest value, one operation at a time.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "work = nums[:]",
        "ops = 0",
        "while more than one distinct value:",
        "    largest = max(work)",
        "    nxt = max(v for v in work if v < largest)",
        "    work[first index of largest] = nxt",
        "    ops += 1",
        "return ops",
      ],
      code: `def reduction_operations(nums):
    work = nums[:]
    ops = 0
    while len(set(work)) > 1:
        largest = max(work)
        nxt = max(v for v in work if v < largest)
        work[work.index(largest)] = nxt
        ops += 1
    return ops`,
      steps: [
        {
          title: "ops starts at 0",
          body:
            "`work` is a scratch copy of the input, so the original array is never mutated. `ops` counts the reductions and starts at 0.\n\n`[5, 1, 3]` contains three distinct values, so the loop will have work to do.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "work",
              values: [5, 1, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "0" },
                { name: "distinct", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Enter the loop",
          body:
            "The condition `len(set(work)) > 1` asks: is more than one distinct value left? With `{1, 3, 5}` the answer is yes, so we step inside.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "work",
              values: [5, 1, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "vars", items: [{ name: "distinct", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Largest is 5",
          body:
            "`max(work)` scans all three cells and returns 5, the value at index 0. That cell is the only one the operation may touch.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "work",
              values: [5, 1, 3],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "max", index: 0 }],
            },
            { kind: "vars", items: [{ name: "largest", value: "5" }] },
          ],
        },
        {
          title: "Next largest below 5",
          body:
            "Now the biggest value strictly smaller than 5: that is 3. The arrow points from the value being reduced to its destination.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "work",
              values: [5, 1, 3],
              states: { 0: "active", 1: "muted", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "next below 5", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "largest", value: "5" },
                { name: "nxt", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Reduce 5 → 3",
          body:
            "Index 0 becomes 3, giving `[3, 1, 3]`. That completes one operation, so `ops` moves to 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "work",
              values: [3, 1, 3],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "ops", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Largest is 3 - twice",
          body:
            "Two cells now hold 3. The rules say to break ties by index, so the operation targets index 0 first.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "work",
              values: [3, 1, 3],
              states: { 0: "active", 1: "muted", 2: "active" },
              pointers: [{ name: "max", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "largest", value: "3" },
                { name: "ops", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Next below 3 is 1",
          body: "Only 1 is strictly smaller than 3, so `nxt = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "work",
              values: [3, 1, 3],
              states: { 0: "active", 1: "compare", 2: "active" },
              connectors: [{ from: 0, to: 1, label: "next below 3", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "nxt", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Reduce 3 → 1",
          body: "Index 0 drops to 1: `[1, 1, 3]`. `ops` becomes 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "work",
              values: [1, 1, 3],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "ops", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Last 3 → 1",
          body:
            "The remaining 3 at index 2 is reduced as well, giving `[1, 1, 1]`. `set(work)` is now `{1}`, so the `while` condition fails and the loop ends.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The cost of simulating",
            text: "Every operation rescans the array to find the two largest values, and there can be O(n²) operations - O(n³) work in the worst case.",
          },
          visual: [
            {
              kind: "array",
              label: "work",
              values: [1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "ops", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return 3",
          body: "All elements are equal and `ops` holds the number of reductions performed: 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "3 operations on [5, 1, 3]" },
          ],
        },
      ],
    },
    {
      id: "sort-running-count",
      name: "Sort + running count",
      tagline: "Sort once, then charge every element for the number of distinct levels below it.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "ops = levels = 0",
        "for i in 1..n-1:",
        "    if nums[i-1] < nums[i]:",
        "        levels += 1",
        "    ops += levels",
        "return ops",
      ],
      code: `def reduction_operations(nums):
    nums.sort()
    ops = levels = 0
    for i in range(1, len(nums)):
        if nums[i - 1] < nums[i]:
            levels += 1
        ops += levels
    return ops`,
      steps: [
        {
          title: "Sort first",
          body:
            "After sorting, equal values are adjacent and every distinct value forms one level: `[5, 1, 3]` becomes `[1, 3, 5]`.\n\nNow one left-to-right sweep can count all the reductions.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
          ],
        },
        {
          title: "ops = levels = 0",
          body:
            "`levels` tracks how many distinct values lie strictly below the current element. `ops` accumulates the reductions.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 3, 5] },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "0" },
                { name: "levels", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 1 < 3",
          body:
            "Compare neighbours. `nums[0] = 1` differs from `nums[1] = 3`, so a new distinct value starts here.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "compare", 2: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "levels", value: "0" }] },
          ],
        },
        {
          title: "levels becomes 1",
          body:
            "One value (1) now sits below the current element. Every element at or above 3 owes at least one reduction.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "active", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "levels", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Charge one reduction to 3",
          body:
            "`3` must come down to `1`, which is exactly `levels = 1` operation. `ops` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "found", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "1", state: "new" },
                { name: "levels", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 3 < 5",
          body:
            "The next pair differs too: `3 < 5`, so 5 sits one level higher than 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "levels", value: "1" }] },
          ],
        },
        {
          title: "levels becomes 2",
          body: "Two distinct values (1 and 3) are now below 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "vars", items: [{ name: "levels", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Charge two reductions to 5",
          body:
            "5 must fall to 3 and then to 1 - two reductions, exactly `levels`. `ops` becomes `1 + 2 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "calc",
              label: "ops += levels",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
            },
            { kind: "vars", items: [{ name: "ops", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Each element paid for the number of levels below it: 1 pays 0, 3 pays 1, 5 pays 2. The total is 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(n log n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "sort-suffix-count",
      name: "Sort + suffix count",
      tagline: "Same sort, opposite accounting: each wall between values is crossed by its whole suffix.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "ops = 0",
        "for i in 1..n-1:",
        "    if nums[i-1] < nums[i]:",
        "        ops += n - i    # size of the suffix starting at i",
        "return ops",
      ],
      code: `def reduction_operations(nums):
    nums.sort()
    ops = 0
    for i in range(1, len(nums)):
        if nums[i - 1] < nums[i]:
            ops += len(nums) - i
    return ops`,
      steps: [
        {
          title: "Sort first",
          body:
            "Sorting gives `[1, 3, 5]`. Each gap between neighbours is a wall: every element to its right must cross it on the way down.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "walls sit between different neighbours",
            },
          ],
        },
        {
          title: "ops = 0",
          body:
            "Instead of charging each element, we charge each wall with the number of elements that must cross it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 3, 5] },
            { kind: "vars", items: [{ name: "ops", value: "0" }] },
          ],
        },
        {
          title: "i = 1: wall after 1",
          body: "`nums[0] = 1 < nums[1] = 3`, so there is a wall between indices 0 and 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "compare", 2: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "Suffix [3, 5] crosses it",
          body:
            "Every element from index `i` to the end is larger than 1, so all of them cross this wall exactly once. The suffix size is `n - i = 3 - 1 = 2`.\n\n`ops` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "muted", 1: "active", 2: "active" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "calc",
              label: "suffix size = n − i",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "ops", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 2: wall after 3",
          body: "`3 < 5`, so a second wall sits between indices 1 and 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "muted", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "ops", value: "2" }] },
          ],
        },
        {
          title: "Only 5 crosses this one",
          body:
            "The suffix starting at index 2 is just `[5]`: `n - i = 3 - 2 = 1` element. `ops` becomes `2 + 1 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 3, 5],
              states: { 0: "muted", 1: "muted", 2: "active" },
              window: { from: 2, to: 2 },
            },
            {
              kind: "calc",
              label: "suffix size = n − i",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
            },
            { kind: "vars", items: [{ name: "ops", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "3 crossed one wall, 5 crossed two - three operations in total. Same answer, counted from the right.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(n log n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
