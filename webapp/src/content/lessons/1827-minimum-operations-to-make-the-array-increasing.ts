import type { Lesson } from "../../lib/types";

export const minimumOperationsToMakeTheArrayIncreasing: Lesson = {
  question: 1827,
  statement:
    "You are given an integer array `nums` (0-indexed). In one operation you may pick any element and increment it by 1. Return the minimum number of operations needed to make `nums` strictly increasing.",
  example: {
    input: "nums = [1, 1, 1]",
    output: "3",
    explanation: "[1, 1, 1] becomes [1, 2, 3]: the middle 1 is raised once and the last 1 twice.",
  },
  tags: ["Array", "Greedy"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate the increments",
      tagline: "Do literally what the statement says: bump a number until it clears its left neighbour.",
      time: "O(n + total increments)",
      space: "O(1)",
      pseudocode: [
        "for i from 1 to n-1:",
        "    while nums[i] <= nums[i-1]:",
        "        nums[i] += 1",
        "        ops += 1",
        "return ops",
      ],
      code: `def min_operations(nums):
    ops = 0
    for i in range(1, len(nums)):
        while nums[i] <= nums[i-1]:
            nums[i] += 1
            ops += 1
    return ops`,
      steps: [
        {
          title: "Scan left to right",
          body:
            "A strictly increasing array satisfies `nums[i-1] < nums[i]` for every neighbouring pair, so one left-to-right pass can fix each pair as it is met.\n\nStart at `i = 1` with `ops = 0`: the pair under inspection is `(nums[0], nums[1]) = (1, 1)`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "ops", value: "0" }] },
          ],
        },
        {
          title: "1 ≤ 1 → not increasing",
          body:
            "The while condition compares the current element with the one before it: `1 <= 1` is true.\n\nEqual neighbours are not strictly increasing, so the right element has to go up.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "1",
              result: "true",
              verdict: "too-small",
              verdictText: "not strictly greater → raise nums[i]",
            },
          ],
        },
        {
          title: "Raise nums[1] to 2",
          body:
            "Increment the element and count the operation: `nums[1]` becomes 2 and `ops` becomes 1.\n\nThe while re-checks `2 <= 1` - false - so this pair is fixed and `i` can advance.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "ops", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 2: 1 ≤ 2",
          body:
            "Move to the last element. Compare `nums[2] = 1` with `nums[1] = 2`: `1 <= 2` is true again.\n\nThe last element is smaller than its left neighbour, so it must be raised.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1],
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "i-1", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "2",
              result: "true",
              verdict: "too-small",
              verdictText: "1 is below 2 → raise",
            },
          ],
        },
        {
          title: "1 → 2, ops = 2",
          body:
            "Raise it once: `nums[2]` becomes 2 and `ops` becomes 2.\n\nBut now `2 <= 2` - equal is still not strictly greater, so the while loop keeps going.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "ops", value: "2", state: "new" }] },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "2",
              result: "true",
              verdict: "too-small",
              verdictText: "equal is still not increasing",
            },
          ],
        },
        {
          title: "2 → 3, ops = 3",
          body:
            "One more increment: `nums[2]` becomes 3 and `ops` becomes 3. Now `3 <= 2` is false, the while exits and the outer loop ends too.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "ops", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return the counter",
          body:
            "The array is `[1, 2, 3]` - strictly increasing - and `ops = 3` counts every single increment: one on the middle element, two on the last.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Increments happen one at a time. If a value must grow by 10,000, the while loop spins 10,000 times. The next approaches jump straight to the final value.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "1 + 2 increments" },
          ],
        },
      ],
    },
    {
      id: "target-array",
      name: "Build the target array",
      tagline: "Construct the smallest strictly increasing array above nums, then sum the gaps.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "target = [nums[0]]",
        "for x in nums[1:]:",
        "    target.append(max(x, target[-1] + 1))",
        "return sum(t - x for t, x in zip(target, nums))",
      ],
      code: `def min_operations(nums):
    target = [nums[0]]
    for x in nums[1:]:
        target.append(max(x, target[-1] + 1))
    return sum(t - x for t, x in zip(target, nums))`,
      steps: [
        {
          title: "Start the target array",
          body:
            "The final array can only grow, so keeping `nums[0]` is always optimal - raising it would only cost more. `target` will hold the smallest strictly increasing array we can aim for.\n\nEach next entry is `max(x, target[-1] + 1)`: keep `x` if it already clears the previous entry, otherwise lift it to `previous + 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "target (built)",
              values: [1],
              states: { 0: "found" },
              caption: "the smallest strictly increasing array we can aim for",
            },
          ],
        },
        {
          title: "x = 5 clears the floor",
          body:
            "The previous target value is 1, so this entry must be at least `1 + 1 = 2`. The incoming `x = 5` is already bigger, so `max(5, 2) = 5` and nothing is raised.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "array",
              label: "target (built)",
              values: [1, 5],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", label: "floor = target[-1] + 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5" },
                { name: "max(x, floor)", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 2 is below the floor",
          body:
            "The previous target value is now 5, so the floor is `5 + 1 = 6`. Since `2 < 6`, this entry is raised to 6 - the final array must keep growing even when the input drops.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 1: "visited", 2: "active" },
            },
            {
              kind: "array",
              label: "target (built)",
              values: [1, 5, 6],
              states: { 2: "found" },
            },
            {
              kind: "calc",
              label: "floor = target[-1] + 1",
              left: "5",
              op: "+",
              right: "1",
              result: "6",
              verdict: "too-small",
              verdictText: "x = 2 is below 6 → raise to 6",
            },
          ],
        },
        {
          title: "x = 4 → 7",
          body:
            "The floor is now `6 + 1 = 7`, and `4 < 7`, so this entry becomes 7.\n\nNotice the target is always exactly one more than the previous entry here - the input keeps dropping.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 2: "visited", 3: "active" },
            },
            {
              kind: "array",
              label: "target (built)",
              values: [1, 5, 6, 7],
              states: { 3: "found" },
            },
            {
              kind: "calc",
              label: "floor = target[-1] + 1",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
              verdict: "too-small",
              verdictText: "x = 4 is below 7 → raise to 7",
            },
          ],
        },
        {
          title: "x = 1 → 8",
          body:
            "One more: `7 + 1 = 8`, and `1 < 8`, so the last entry becomes 8.\n\nThe target array is complete: `[1, 5, 6, 7, 8]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 3: "visited", 4: "active" },
            },
            {
              kind: "array",
              label: "target (built)",
              values: [1, 5, 6, 7, 8],
              states: { 4: "found" },
            },
            {
              kind: "calc",
              label: "floor = target[-1] + 1",
              left: "7",
              op: "+",
              right: "1",
              result: "8",
              verdict: "too-small",
              verdictText: "x = 1 is below 8 → raise to 8",
            },
          ],
        },
        {
          title: "Sum the gaps",
          body:
            "Every operation raises one element, so the cost per position is `target[i] - nums[i]`: 0, 0, 4, 3, 7. Their sum is `14`.\n\nThat is exactly the answer the simulation would reach, but in one pass instead of fourteen increments.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why the target is minimal",
            text: "Any valid final array must satisfy final[0] >= nums[0] and final[i] >= max(nums[i], final[i-1] + 1). Our target is the pointwise smallest array meeting that requirement, so no other answer can cost less.",
          },
          visual: [
            { kind: "array", label: "nums", values: [1, 5, 2, 4, 1] },
            { kind: "array", label: "target", values: [1, 5, 6, 7, 8] },
            {
              kind: "vars",
              items: [
                { name: "gaps", value: "0, 0, 4, 3, 7" },
                { name: "total", value: "14", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "14" },
          ],
        },
      ],
    },
    {
      id: "greedy",
      name: "Greedy one pass",
      tagline: "Keep only the previous final value - the target array collapses to a single integer.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prev = 0",
        "ops = 0",
        "for curr in nums:",
        "    if curr > prev:",
        "        prev = curr",
        "    else:",
        "        prev += 1",
        "        ops += prev - curr",
        "return ops",
      ],
      code: `def min_operations(nums):
    ops = 0
    prev = 0
    for curr in nums:
        if curr > prev:
            prev = curr
        else:
            prev += 1
            ops += prev - curr
    return ops`,
      steps: [
        {
          title: "Track the last final value",
          body:
            "The target array from the previous approach is only ever read at its end - so store just that: `prev`, the last value of the final array. Before the loop it is 0, a sentinel smaller than any input.\n\n`ops` accumulates the cost.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 0: "active" },
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "0" },
                { name: "ops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "curr = 1 clears prev = 0",
          body:
            "`1 > 0`, so nothing has to be raised: `prev` simply becomes 1.\n\nThe first element never needs changing - there is nothing to its left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 0: "visited" },
              pointers: [{ name: "curr", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "0",
              result: "true",
              verdict: "match",
              verdictText: "already increasing → no operations",
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "1", state: "new" },
                { name: "ops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "curr = 5 clears prev = 1",
          body:
            "`5 > 1` again, so `prev` becomes 5. So far the final array looks exactly like the input: `[1, 5]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "curr", index: 1 }],
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "1",
              result: "true",
              verdict: "match",
              verdictText: "already increasing → no operations",
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "5", state: "new" },
                { name: "ops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "curr = 2 ≤ prev = 5 → floor 6",
          body:
            "Now the branch flips: `2 > 5` is false, so the next final value must be at least `prev + 1 = 6`.\n\nThe element is lifted to 6, one above its left neighbour.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "calc", label: "prev + 1", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "6", state: "new" },
                { name: "ops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pay the gap: 6 − 2 = 4",
          body:
            "Raising 2 to 6 costs `6 - 2 = 4` operations, so `ops` becomes 4.\n\n`prev` is already 6 - it is the last value of the final array, not of the input.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 1: "visited", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "calc", label: "prev − curr", left: "6", op: "−", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "6" },
                { name: "ops", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "curr = 4 → floor 7",
          body:
            "`4 > 6` is false again. The floor is `6 + 1 = 7`, so this element is raised from 4 to 7.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "curr", index: 3 }],
            },
            { kind: "calc", label: "prev + 1", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "7", state: "new" },
                { name: "ops", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Pay the gap: 7 − 4 = 3",
          body:
            "`ops` grows by `7 - 4 = 3`, from 4 to 7.\n\nEvery element so far has been handled with exactly one comparison.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "curr", index: 3 }],
            },
            { kind: "calc", label: "prev − curr", left: "7", op: "−", right: "4", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "7" },
                { name: "ops", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "curr = 1 → floor 8",
          body:
            "Last element: `1 > 7` is false, so the floor is `7 + 1 = 8` and `prev` becomes 8.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "curr", index: 4 }],
            },
            { kind: "calc", label: "prev + 1", left: "7", op: "+", right: "1", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "8", state: "new" },
                { name: "ops", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Pay the gap: 8 − 1 = 7",
          body:
            "`ops` grows by `8 - 1 = 7`, from 7 to 14.\n\nThe final array is `[1, 5, 6, 7, 8]` - every cost has been paid exactly.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 4: "active" },
              pointers: [{ name: "curr", index: 4 }],
            },
            { kind: "calc", label: "prev − curr", left: "8", op: "−", right: "1", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "8" },
                { name: "ops", value: "14", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 14",
          body:
            "One pass, one integer of state: `14` operations are necessary and sufficient.\n\nThis is the expected interview solution - the same greedy as the target array, with the array itself thrown away.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 2, 4, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "final array", value: "[1, 5, 6, 7, 8]" },
                { name: "ops", value: "14", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "14", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
