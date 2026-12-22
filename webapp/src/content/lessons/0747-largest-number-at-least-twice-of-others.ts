import type { Lesson } from "../../lib/types";

export const largestNumberTwice: Lesson = {
  question: 747,
  statement:
    "Given an integer array `nums` where the largest element is unique, return the index of that largest element if it is at least twice as large as every other element. Otherwise return `-1`.",
  example: {
    input: "nums = [3, 6, 1, 0]",
    output: "1",
    explanation: "6 is the largest value, and 6 ≥ 2·3, 6 ≥ 2·1 and 6 ≥ 2·0, so its index 1 is returned.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "sort-descending",
      name: "Sort, then compare the top two",
      tagline: "The largest only has to beat the runner-up - sort descending and read the first two values.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "pairs = (value, index) for every element, sorted descending",
        "largest, top_index = pairs[0]",
        "second = pairs[1].value",
        "if largest >= 2 * second:",
        "    return top_index",
        "return -1",
      ],
      code: `def dominant_index(nums):
    pairs = sorted(((v, i) for i, v in enumerate(nums)), reverse=True)
    largest, top_index = pairs[0]
    second = pairs[1][0]
    if largest >= 2 * second:
        return top_index
    return -1`,
      steps: [
        {
          title: "Pair values with indexes",
          body:
            "The answer is an **index**, so a plain sorted list of values would lose the thing we must return. Carry `(value, index)` pairs instead.\n\n`[3, 6, 1, 0]` becomes `[(3,0), (6,1), (1,2), (0,3)]` - each value remembers where it came from.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 1, 0],
              caption: "the small label under each cell is its index",
            },
            { kind: "vars", items: [{ name: "pairs", value: "(3,0) (6,1) (1,2) (0,3)" }] },
          ],
        },
        {
          title: "Sort descending",
          body:
            "Sorting the pairs by value, biggest first, gives `[(6,1), (3,0), (1,2), (0,3)]`.\n\nThe values now read `[6, 3, 1, 0]` and the index labels follow their values: `[1, 0, 2, 3]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted pairs",
              values: [6, 3, 1, 0],
              indexLabels: [1, 0, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "top = value · bottom = original index",
            },
          ],
        },
        {
          title: "Largest = 6 at index 1",
          body:
            "`pairs[0] = (6, 1)`, so `largest = 6` and the candidate answer is `top_index = 1`.\n\nThe index is only remembered here - the comparison that follows uses the value.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sorted pairs",
              values: [6, 3, 1, 0],
              indexLabels: [1, 0, 2, 3],
              states: { 0: "found" },
              pointers: [{ name: "largest", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "largest", value: "6", state: "found" },
                { name: "top_index", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Runner-up = 3",
          body:
            "`pairs[1] = (3, 0)`, so `second = 3`.\n\nWhy the runner-up is enough: it is the biggest value among all the others. If 6 is at least twice 3, it is automatically at least twice anything smaller.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted pairs",
              values: [6, 3, 1, 0],
              indexLabels: [1, 0, 2, 3],
              states: { 0: "found", 1: "compare" },
              pointers: [
                { name: "largest", index: 0 },
                { name: "second", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "second", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Double it: 2 × 3 = 6",
          body:
            "Compute the target before comparing: `2 * second = 2 * 3 = 6`.\n\nThis is the exact number `largest` must reach for the answer to be valid.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted pairs",
              values: [6, 3, 1, 0],
              indexLabels: [1, 0, 2, 3],
              states: { 0: "found", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "compare", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
          ],
        },
        {
          title: "6 ≥ 6 → return 1",
          body:
            "Now the decision: `largest = 6` is at least `6`, so the condition holds and we return `top_index = 1`.\n\nCounter-example `[1, 2, 3, 4]`: sorted `[4, 3, 2, 1]`, and `2 * 3 = 6 > 4`, so it would return `-1`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Sorting is the cost",
            text: "O(n log n) time and an O(n) copy of the pairs - the scans in the next approaches do the same job in O(n) with O(1) extra space.",
          },
          visual: [
            {
              kind: "array",
              label: "sorted pairs",
              values: [6, 3, 1, 0],
              indexLabels: [1, 0, 2, 3],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
            },
            {
              kind: "calc",
              left: "6",
              op: "≥",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "largest is at least twice the runner-up",
            },
            { kind: "answer", label: "return", value: "1", sub: "index of 6" },
          ],
        },
      ],
    },
    {
      id: "max-then-scan",
      name: "Find the max, then check everyone",
      tagline: "One pass to know the champion, a second pass to verify no other number is more than half of it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "m = max(nums)",
        "for x in nums:",
        "    if x != m and m < 2 * x:",
        "        return -1",
        "return nums.index(m)",
      ],
      code: `def dominant_index(nums):
    m = max(nums)
    for x in nums:
        if x != m and m < 2 * x:
            return -1
    return nums.index(m)`,
      steps: [
        {
          title: "Champion: m = 6",
          body:
            "The condition is about the largest element, so find it first: `max([3, 6, 1, 0]) = 6`.\n\nEverything else will be compared against this single number.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 1, 0],
              states: { 0: "visited", 1: "found", 2: "visited", 3: "visited" },
              pointers: [{ name: "m", index: 1 }],
            },
            { kind: "vars", items: [{ name: "m", value: "6", state: "found" }] },
          ],
        },
        {
          title: "x = 3: double it first",
          body:
            "Walk the array from the left. For `x = 3`, the test `m < 2 * x` needs `2 * x`, so compute it before deciding anything.\n\n`2 * 3 = 6`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 1, 0],
              states: { 0: "active", 1: "found" },
              pointers: [
                { name: "x", index: 0 },
                { name: "m", index: 1, tone: "muted" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
          ],
        },
        {
          title: "6 < 6? No → keep going",
          body:
            "Compare the doubled value with the champion: `6 < 6` is `False`, so 3 is not a threat and the loop continues.\n\nHad it been `True` - say `x = 4` while `m = 6` - the function would return `-1` immediately.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 1, 0],
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "calc",
              left: "6",
              op: "<",
              right: "6",
              result: "False",
              verdictText: "3 is fine, continue",
            },
          ],
        },
        {
          title: "x = 6: skip the max itself",
          body:
            "When `x` is the champion, `x != m` is false and the check is skipped - a number is never compared with twice itself.\n\nSo index 1 costs nothing here.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 1, 0],
              states: { 0: "visited", 1: "muted" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x != m", value: "False", state: "muted" },
                { name: "action", value: "skip" },
              ],
            },
          ],
        },
        {
          title: "x = 1 and x = 0 also pass",
          body:
            "Same two computations for the rest: `2 * 1 = 2` and `2 * 0 = 0`.\n\nBoth are far below 6, so `m < 2 * x` is `False` twice and nothing returns.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 1, 0],
              states: { 0: "visited", 1: "found", 2: "visited", 3: "visited" },
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2", verdictText: "6 < 2 is False" },
            { kind: "calc", left: "2", op: "×", right: "0", result: "0", verdictText: "6 < 0 is False" },
          ],
        },
        {
          title: "No threat found → return index 1",
          body:
            "The loop finished without returning `-1`, so 6 really is at least twice every other value. `nums.index(6)` finds it at index 1.\n\nTwo passes over the array: O(n) time, O(1) extra space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "m", index: 1 }],
            },
            { kind: "answer", label: "return", value: "1", sub: "nums.index(6)" },
          ],
        },
      ],
    },
    {
      id: "single-pass-top-two",
      name: "Single pass: keep the top two",
      tagline: "Remember the largest and the runner-up as you go - one pass, and the final check is one comparison.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "largest = second = -1",
        "top_index = -1",
        "for i, x in enumerate(nums):",
        "    if x > largest:",
        "        second = largest",
        "        largest = x",
        "        top_index = i",
        "    elif x > second:",
        "        second = x",
        "if largest >= 2 * second:",
        "    return top_index",
        "return -1",
      ],
      code: `def dominant_index(nums):
    largest = second = -1
    top_index = -1
    for i, x in enumerate(nums):
        if x > largest:
            second = largest
            largest = x
            top_index = i
        elif x > second:
            second = x
    if largest >= 2 * second:
        return top_index
    return -1`,
      steps: [
        {
          title: "Track the top two while scanning",
          body:
            "The previous approach reads the array twice: once for the max, once to verify. A single pass can do both by remembering the two biggest values seen so far.\n\nStart below every possible value: `largest = second = -1` (the constraints guarantee `nums[i] >= 0`), and `top_index = -1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [3, 6, 1, 0] },
            {
              kind: "vars",
              items: [
                { name: "largest", value: "-1" },
                { name: "second", value: "-1" },
                { name: "top_index", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "i = 0, x = 3: new largest",
          body:
            "`3 > largest(-1)` is true, so 3 becomes the new champion: `largest = 3`, `top_index = 0`. There was no old champion, so `second` stays -1.\n\nNothing is compared with a double yet - we are still just collecting the top two.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "3 > -1", value: "True", state: "found" },
                { name: "largest", value: "3", state: "new" },
                { name: "second", value: "-1" },
                { name: "top_index", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1, x = 6: 6 > 3 → shift",
          body:
            "`6 > largest(3)` is true. Before overwriting, the old champion slides down: `second = 3`.\n\nThen `largest = 6` and `top_index = 1`. The order of those assignments matters - demote first, then install.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "3 → second", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "6 > 3", value: "True", state: "found" },
                { name: "largest", value: "6", state: "new" },
                { name: "second", value: "3", state: "new" },
                { name: "top_index", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 2, x = 1: below both",
          body:
            "`1 > 6` is false, so the `if` is skipped. `1 > second(3)` is also false, so the `elif` is skipped too.\n\nNothing changes - 1 is neither champion nor runner-up material.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 1, 0],
              states: { 0: "visited", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "1 > 6", value: "False", state: "muted" },
                { name: "1 > 3", value: "False", state: "muted" },
                { name: "largest", value: "6" },
                { name: "second", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 3, x = 0: nothing changes",
          body:
            "`0 > 6` and `0 > 3` are both false, so 0 is ignored as well.\n\nThe scan is done: `largest = 6`, `second = 3`, `top_index = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 6, 1, 0],
              states: { 0: "visited", 1: "found", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "0 > 6", value: "False", state: "muted" },
                { name: "0 > 3", value: "False", state: "muted" },
                { name: "largest", value: "6" },
                { name: "second", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Double the runner-up: 2 × 3 = 6",
          body:
            "The loop is over, so now the one real comparison is prepared: `2 * second = 2 * 3 = 6`.\n\nEvery other number is at most `second`, so checking `largest` against `2 * second` checks it against all of them at once.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "calc", left: "2", op: "×", right: "3", result: "6" }],
        },
        {
          title: "6 ≥ 6 → return top_index = 1",
          body:
            "`largest = 6` is at least 6, so 6 is at least twice every other number. Return `top_index = 1`.\n\nOne pass, two variables: O(n) time and O(1) space. With `[1, 2, 3, 4]` the scan ends with `largest = 4`, `second = 3`, and `4 ≥ 6` is false → `-1`.",
          pseudoLine: 11,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why the second max is enough",
            text: "largest >= 2 * second implies largest >= 2 * x for every other x, because second is the maximum of those x.",
          },
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "≥",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "at least twice the runner-up",
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
