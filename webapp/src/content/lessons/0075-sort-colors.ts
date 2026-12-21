import type { Lesson } from "../../lib/types";

export const sortColors: Lesson = {
  question: 75,
  statement:
    "Given an array `nums` where every value is `0` (red), `1` (white) or `2` (blue), sort it in place so equal values are adjacent in the order 0, 1, 2. You must not use a built-in sort, and the expected solution is a single pass with `O(1)` extra space.",
  example: {
    input: "nums = [2, 0, 2, 1, 1, 0]",
    output: "[0, 0, 1, 1, 2, 2]",
    explanation: "Two of each colour - reds first, then whites, then blues.",
  },
  tags: ["Array", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "bubble-sort",
      name: "Bubble sort",
      tagline: "Compare neighbours and swap when they are out of order, over and over.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "n = len(nums)",
        "for end in range(n - 1, 0, -1):",
        "    swapped = False",
        "    for i in range(end):",
        "        if nums[i] > nums[i + 1]:",
        "            swap nums[i], nums[i + 1]",
        "            swapped = True",
        "    if not swapped:",
        "        break",
      ],
      code: `def sort_colors(nums):
    n = len(nums)
    for end in range(n - 1, 0, -1):
        swapped = False
        for i in range(end):
            if nums[i] > nums[i + 1]:
                nums[i], nums[i + 1] = nums[i + 1], nums[i]
                swapped = True
        if not swapped:
            break`,
      steps: [
        {
          title: "Pass 1 starts at i = 0",
          body:
            "The most literal sort without a library: walk the array comparing adjacent pairs. Any out-of-order pair gets swapped, and the largest value bubbles to the end of the pass.\n\n`end = 5` means this pass compares indices 0..4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 0, 2, 1, 1, 0],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "end", value: "5" },
                { name: "swapped", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Compare 2 and 0",
          body: "The first pair is out of order - the left value is bigger than the right one.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 0, 2, 1, 1, 0],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "2", op: ">", right: "0", result: "True" },
          ],
        },
        {
          title: "2 > 0 → swap",
          body: "Swapping puts 0 first and pushes 2 one position right. `swapped` becomes True, so this pass will not be the last one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 2, 1, 1, 0],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "swapped", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 vs 2 → no swap",
          body: "Equal neighbours are already in order, so nothing moves and `i` advances.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 2, 1, 1, 0],
              pointers: [{ name: "i", index: 1 }],
              states: { 1: "compare", 2: "compare" },
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "i = 2: 2 > 1 → swap",
          body: "Another inversion: the 2 must move right again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 2, 1, 1, 0],
              pointers: [{ name: "i", index: 2 }],
              states: { 2: "compare", 3: "compare" },
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True" },
          ],
        },
        {
          title: "After the swap: [0, 2, 1, 2, 1, 0]",
          body: "The 2 keeps travelling right, one adjacent swap at a time.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 1, 2, 1, 0],
              pointers: [{ name: "i", index: 2 }],
              states: { 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "Pass 1 ends: largest 2 parked at index 5",
          body:
            "The last two comparisons (2 vs 1, then 2 vs 0) swap as well, so after the whole pass the array is `[0, 2, 1, 1, 0, 2]` - the largest value is in its final place.\n\nNext pass only needs to touch indices 0..4.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 2, 1, 1, 0, 2],
              states: { 5: "found" },
              pointers: [{ name: "next end", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "end", value: "4" },
                { name: "swapped", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Four passes later: [0, 0, 1, 1, 2, 2]",
          body:
            "Each pass fixes one more value at the right end. After four passes the array is sorted, and a fifth pass makes no swaps - `swapped` stays False and the loop breaks.\n\nCorrect, in place, and simple - but O(n²) comparisons for n values.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 1, 1, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "nums", value: "[0, 0, 1, 1, 2, 2]", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "counting-sort",
      name: "Counting sort (two passes)",
      tagline: "Count the 0s, 1s and 2s, then overwrite the array with that many of each.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = [0, 0, 0]",
        "for x in nums:",
        "    count[x] += 1",
        "i = 0",
        "for color in (0, 1, 2):",
        "    for _ in range(count[color]):",
        "        nums[i] = color",
        "        i += 1",
      ],
      code: `def sort_colors(nums):
    count = [0, 0, 0]
    for x in nums:
        count[x] += 1
    i = 0
    for color in (0, 1, 2):
        for _ in range(count[color]):
            nums[i] = color
            i += 1`,
      steps: [
        {
          title: "Count first, write later",
          body:
            "There are only three possible values, so there is no need to compare anything: just count how many of each exist.\n\n`count` has one slot per colour, all starting at 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 0, 2, 1, 1, 0],
              pointers: [{ name: "x", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "count",
              values: [0, 0, 0],
              indexLabels: ["red", "white", "blue"],
            },
          ],
        },
        {
          title: "Read 2 → count[2] = 0 + 1 = 1",
          body: "The first value is a blue 2, so its counter goes from 0 to 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 0, 2, 1, 1, 0],
              pointers: [{ name: "x", index: 0 }],
              states: { 0: "visited" },
            },
            {
              kind: "array",
              label: "count",
              values: [0, 0, 1],
              indexLabels: ["red", "white", "blue"],
              states: { 2: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Read 0 → count[0] = 1",
          body: "The next value is a red 0, so `count[0]` becomes 1. The same increment repeats for every element.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 0, 2, 1, 1, 0],
              pointers: [{ name: "x", index: 1 }],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "array",
              label: "count",
              values: [1, 0, 1],
              indexLabels: ["red", "white", "blue"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "After the scan: count = [2, 2, 2]",
          body:
            "All six values are counted: two 0s, two 1s, two 2s. The first pass is done - reset the write cursor `i` to 0 and start overwriting from the left.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 0, 2, 1, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "array",
              label: "count",
              values: [2, 2, 2],
              indexLabels: ["red", "white", "blue"],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "Write two 0s at the front",
          body:
            "`count[0] = 2`, so write 0 into `nums[0]` and `nums[1]`, advancing `i` each time. The old values there are simply overwritten - we already know what they were from the counts.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 2, 1, 1, 0],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "color", value: "0" },
                { name: "writes", value: "2" },
                { name: "i", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Then two 1s",
          body: "`count[1] = 2` writes at indices 2 and 3. Half of the array is now final.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 1, 1, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "color", value: "1" },
                { name: "writes", value: "2" },
                { name: "i", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Then two 2s → sorted",
          body:
            "The last two slots get 2s and `i` reaches 6. Two linear passes, three counters - O(n) time and O(1) extra space.\n\nThe only downside: it reads the data twice, while the three-pointer method manages with one pass.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 1, 1, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "nums", value: "[0, 0, 1, 1, 2, 2]", sub: "O(n) time · O(1) space · two passes" },
          ],
        },
      ],
    },
    {
      id: "dutch-national-flag",
      name: "Dutch national flag (three pointers)",
      tagline: "One pass with lo, mid, hi: 0s go left, 2s go right, 1s stay in the middle.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "lo, mid, hi = 0, 0, n - 1",
        "while mid <= hi:",
        "    if nums[mid] == 0:",
        "        swap nums[lo], nums[mid]",
        "        lo += 1",
        "        mid += 1",
        "    elif nums[mid] == 1:",
        "        mid += 1",
        "    else:",
        "        swap nums[mid], nums[hi]",
        "        hi -= 1",
      ],
      code: `def sort_colors(nums):
    lo, mid, hi = 0, 0, len(nums) - 1
    while mid <= hi:
        if nums[mid] == 0:
            nums[lo], nums[mid] = nums[mid], nums[lo]
            lo += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[hi] = nums[hi], nums[mid]
            hi -= 1`,
      steps: [
        {
          title: "Three pointers, three regions",
          body:
            "Keep an invariant while scanning: everything **left of `lo`** is 0, everything **between `lo` and `mid`** is 1, and everything **right of `hi`** is 2. The range `mid..hi` is still unknown.\n\nAt the start nothing is classified: `lo = mid = 0`, `hi = 5`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 0, 2, 1, 1, 0],
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "mint" },
                { name: "hi", index: 5 },
              ],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "0s", value: "none yet" },
                { name: "1s", value: "none yet" },
                { name: "2s", value: "none yet" },
              ],
            },
          ],
        },
        {
          title: "nums[mid] = 2: is it 0?",
          body: "Read the cell under `mid` and test the first branch.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 0, 2, 1, 1, 0],
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "mint" },
                { name: "hi", index: 5 },
              ],
              states: { 0: "active" },
            },
            { kind: "calc", left: "2", op: "==", right: "0", result: "False" },
          ],
        },
        {
          title: "2 == 1? No → it is blue",
          body:
            "The second test also fails, so the value must be a 2 - it belongs to the right region. Neither pointer has moved yet.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 0, 2, 1, 1, 0],
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "mint" },
                { name: "hi", index: 5 },
              ],
              states: { 0: "active" },
            },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Swap with hi → [0, 0, 2, 1, 1, 2]",
          body:
            "`nums[mid]` and `nums[hi]` trade places, then `hi` moves left. The 2 is now parked in its final region.\n\n`mid` deliberately does **not** move: the 0 that arrived from the end has never been checked.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 2, 1, 1, 2],
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "mint" },
                { name: "hi", index: 4 },
              ],
              states: { 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "hi", value: "4" },
                { name: "2-region", value: "[5]" },
              ],
            },
          ],
        },
        {
          title: "Now nums[0] = 0: is it 0?",
          body: "The value pulled from the back is red. Test it before acting.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 2, 1, 1, 2],
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0, tone: "mint" },
                { name: "hi", index: 4 },
              ],
              states: { 0: "active", 5: "found" },
            },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True" },
          ],
        },
        {
          title: "Red → swap lo and mid, both advance",
          body:
            "Here `lo` and `mid` point at the same cell, so the swap is a no-op - but both pointers move to 1, growing the 0-region and the 1-region boundary.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 2, 1, 1, 2],
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 1, tone: "mint" },
                { name: "hi", index: 4 },
              ],
              states: { 0: "found", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "mid", value: "1" },
                { name: "0-region", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "Again 0 → lo = mid = 2",
          body: "`nums[1] = 0`, so the same no-op swap repeats and both pointers step to 2. Two reds are locked in.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 2, 1, 1, 2],
              pointers: [
                { name: "lo", index: 2 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 4 },
              ],
              states: { 0: "found", 1: "found", 5: "found" },
            },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True" },
          ],
        },
        {
          title: "nums[2] = 2: neither 0 nor 1",
          body: "Both tests fail again, so this is another blue value for the right region.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 2, 1, 1, 2],
              pointers: [
                { name: "lo", index: 2 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 4 },
              ],
              states: { 2: "active", 0: "found", 1: "found", 5: "found" },
            },
            { kind: "calc", left: "2", op: "==", right: "0", result: "False" },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Swap with hi = 4 → [0, 0, 1, 1, 2, 2]",
          body:
            "The 2 goes to index 4 and the 1 comes back to `mid`. `hi` moves to 3.\n\nAgain `mid` stays put - the incoming 1 still needs to be classified.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 1, 1, 2, 2],
              pointers: [
                { name: "lo", index: 2 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 3 },
              ],
              states: { 0: "found", 1: "found", 4: "found", 5: "found", 2: "active" },
            },
          ],
        },
        {
          title: "Two 1s → mid jumps to 4",
          body:
            "`nums[2] = 1` matches the middle branch, so `mid` becomes 3; `nums[3] = 1` matches again, so `mid` becomes 4. Whites simply stay where they are.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 1, 1, 2, 2],
              pointers: [
                { name: "lo", index: 2 },
                { name: "mid", index: 4, tone: "mint" },
                { name: "hi", index: 3 },
              ],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True" },
          ],
        },
        {
          title: "mid = 4 > hi = 3 → stop",
          body:
            "The unknown range is empty, so the invariant now covers the whole array: 0s left of `lo`, 1s between `lo` and `mid`, 2s right of `hi`.\n\nEvery element was inspected once and swapped at most once - O(n) time, O(1) space, one pass.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Why mid does not move after a hi swap",
            text: "The value coming from hi is unexamined. Advancing mid would skip it. After a lo swap the incoming value is a 1 (lo < mid guaranteed it), so mid is safe to advance.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 1, 1, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "nums", value: "[0, 0, 1, 1, 2, 2]", sub: "O(n) time · O(1) space · one pass" },
          ],
        },
      ],
    },
  ],
};
