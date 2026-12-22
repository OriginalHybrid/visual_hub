import type { Lesson } from "../../lib/types";

export const maximumElementAfterDecreasingAndRearranging: Lesson = {
  question: 1846,
  statement:
    "You are given an array of positive integers `arr`. Rearrange its elements and decrease some of them so that the first element is `1` and every pair of adjacent elements differs by at most `1`. Return the largest possible value of an element.",
  example: {
    input: "arr = [2,2,1,2,1]",
    output: "2",
    explanation:
      "Sorted, arr becomes [1,1,2,2,2] - it already satisfies both rules, so the largest element is 2.",
  },
  tags: ["Array", "Greedy", "Sorting", "Counting Sort"],
  approaches: [
    {
      id: "repeated-passes",
      name: "Repeated passes",
      tagline:
        "Follow the rules literally: sort, force the first element to 1, then keep lowering neighbours until nothing violates the gap rule.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "sort arr ascending",
        "arr[0] = 1",
        "repeat:",
        "    changed = false",
        "    for i from 1 to n-1:",
        "        if arr[i] > arr[i-1] + 1:",
        "            arr[i] = arr[i-1] + 1",
        "            changed = true",
        "until not changed",
        "return arr[-1]",
      ],
      code: `def max_element(arr):
    arr.sort()
    arr[0] = 1
    changed = True
    while changed:
        changed = False
        for i in range(1, len(arr)):
            if arr[i] > arr[i - 1] + 1:
                arr[i] = arr[i - 1] + 1
                changed = True
    return arr[-1]`,
      steps: [
        {
          title: "Sort into non-decreasing order",
          body:
            "Rearranging is free, so put the values in order first: `[2,2,1,2,1]` becomes `[1,1,2,2,2]`.\n\nSorted order gives the staircase its best chance to be tall - each cell can only be one more than the cell on its left.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              caption: "after sorting",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Force the first element to 1",
          body:
            "The rules demand `arr[0] == 1`. It already is 1 here, so nothing is lowered - but on other inputs this is a real change.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "arr[0]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 1: limit is 2",
          body:
            "The neighbour of `arr[0]` may be at most one larger. Compute the limit first: `1 + 1 = 2`.\n\n`arr[1] = 1` is below the limit, so the `if` is false and nothing changes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "arr[i-1] + 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "arr[i]", value: "1" },
                { name: "verdict", value: "1 ≤ 2 → OK", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: exactly at the limit",
          body:
            "Now `arr[1] = 1` is the left neighbour, so the limit is `1 + 1 = 2`. `arr[2] = 2` equals it - still allowed, because the difference may be at most 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "arr[i-1] + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "arr[2] = 2 → OK",
            },
          ],
        },
        {
          title: "i = 3: below the limit",
          body:
            "`arr[2] = 2`, so the next element may be at most 3. `arr[3] = 2` is fine, so again nothing is lowered.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "arr[i-1] + 1", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "arr[i]", value: "2" },
                { name: "verdict", value: "2 ≤ 3 → OK", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 4: the last check",
          body:
            "Same limit again: `2 + 1 = 3`, and `arr[4] = 2 ≤ 3`.\n\nThe pass ends without a single change, so `changed` stays false.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              states: { 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "arr[i-1] + 1", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "changed", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "No changes, loop stops",
          body:
            "`while changed` sees false and exits. The array satisfies both rules: first element 1, every adjacent gap at most 1.",
          pseudoLine: 9,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "When would a pass actually change something?",
            text: "Try [100, 1, 1000]: sorted it is [1, 100, 1000], and one pass lowers it to [1, 2, 3]. After sorting, a single pass is always enough - that is exactly what the next approach proves.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              caption: "valid: first = 1, all gaps ≤ 1",
            },
          ],
        },
        {
          title: "Return the last element",
          body:
            "The largest element sits at the end of the sorted array, so return `arr[-1] = 2`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "the maximum value we can keep" },
          ],
        },
      ],
    },
    {
      id: "sort-cap",
      name: "Sort + running cap",
      tagline:
        "Walk the sorted array once, letting the answer grow by at most 1 per step and never above the current value.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "sort arr ascending",
        "result = 1",
        "for i from 1 to n-1:",
        "    result = min(result + 1, arr[i])",
        "return result",
      ],
      code: `def max_element(arr):
    arr.sort()
    result = 1
    for i in range(1, len(arr)):
        result = min(result + 1, arr[i])
    return result`,
      steps: [
        {
          title: "Sort, then climb",
          body:
            "After sorting, the best array is a staircase that starts at 1 and rises by at most 1 per step. `result` tracks how high that staircase currently is.\n\nWe trace the canonical `[2,2,1,2,1]` → `[1,1,2,2,2]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "array", label: "arr", values: [1, 1, 2, 2, 2], caption: "sorted" }],
        },
        {
          title: "The staircase starts at 1",
          body:
            "The first element is forced to 1, no matter how big it was - so the best we can have after index 0 is `result = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [1, 1, 2, 2, 2], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "result", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 1: 1 blocks growth",
          body:
            "The next rung could be `result + 1 = 2`, but the actual value is only 1 - we may decrease, never increase. So `result = min(2, 1) = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "min(result + 1, arr[i])",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > arr[1] = 1 → keep 1",
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 2: grow to 2",
          body:
            "The candidate is `1 + 1 = 2` and `arr[2] = 2`, so `result = min(2, 2) = 2`. The staircase climbs one step.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "min(result + 1, arr[i])",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 ≤ 2 → result = 2",
            },
            { kind: "vars", items: [{ name: "result", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 3: no room for 3",
          body:
            "The candidate is `2 + 1 = 3`, but `arr[3] = 2`. Keep 2: the staircase may not stand on a value that is not there.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "min(result + 1, arr[i])",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > arr[3] = 2 → keep 2",
            },
          ],
        },
        {
          title: "i = 4: the same cap",
          body:
            "Again `min(2 + 1, 2) = 2`. With two 2s left, the staircase cannot get any taller.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              label: "min(result + 1, arr[i])",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > arr[4] = 2 → keep 2",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "`result` is the tallest staircase that fits under the sorted values - and that is exactly the maximum element we can keep.\n\nOne pass after the sort: O(n log n) time, O(1) extra space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "every value fits under the staircase",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "counting-sort",
      name: "Counting sort",
      tagline:
        "Bucket the values by size and rebuild the staircase bucket by bucket - linear time, no comparison sort.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(arr)",
        "count = [0] * (n + 1)",
        "for each v in arr:",
        "    count[min(v, n)] += 1",
        "result = 0",
        "for v from 1 to n:",
        "    result = min(result + count[v], v)",
        "return result",
      ],
      code: `def max_element(arr):
    n = len(arr)
    count = [0] * (n + 1)
    for v in arr:
        count[min(v, n)] += 1
    result = 0
    for v in range(1, n + 1):
        result = min(result + count[v], v)
    return result`,
      steps: [
        {
          title: "Bucket every value",
          body:
            "Instead of sorting, count how many times each value appears. Values above `n` are capped at `n` - a bucket we can never exceed anyway, since the first element is 1 and each step grows by at most 1.\n\nFor `[2,2,1,2,1]`: two 1s and three 2s, all other buckets empty.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "arr", values: [2, 2, 1, 2, 1] },
            {
              kind: "array",
              label: "count",
              values: [0, 2, 3, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "active", 2: "active" },
              caption: "count[v] = how many copies of v",
            },
          ],
        },
        {
          title: "Start at height 0",
          body:
            "`result` is the maximum value reachable using only the values processed so far. Before any bucket, nothing is reachable.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 2, 3, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "vars", items: [{ name: "result", value: "0", state: "new" }] },
          ],
        },
        {
          title: "v = 1: two copies",
          body:
            "Each copy of 1 can extend the chain by one: `result + count[1] = 0 + 2 = 2`.\n\nBut no element may exceed `v = 1` yet, so `result = min(2, 1) = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 2, 3, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "active" },
            },
            {
              kind: "calc",
              label: "min(result + count[v], v)",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > v = 1 → cap at 1",
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "active" }] },
          ],
        },
        {
          title: "v = 2: three copies",
          body:
            "`1 + 3 = 4`, capped by `v = 2`: `result = min(4, 2) = 2`. The staircase reaches 2 and cannot go higher with values ≤ 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 2, 3, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 1: "muted", 2: "active" },
            },
            {
              kind: "calc",
              label: "min(result + count[v], v)",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > v = 2 → cap at 2",
            },
            { kind: "vars", items: [{ name: "result", value: "2", state: "new" }] },
          ],
        },
        {
          title: "v = 3: an empty bucket",
          body:
            "`count[3] = 0`, so `result = min(2 + 0, 3) = 2`. No copies of 3 means no way to climb higher.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 2, 3, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 3: "muted" },
            },
            { kind: "calc", label: "min(result + count[v], v)", left: "2", op: "+", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "2" }] },
          ],
        },
        {
          title: "v = 4 and 5: still 2",
          body:
            "The remaining buckets are empty as well: `min(2 + 0, v) = 2` for both. Nothing can lift the answer anymore.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 2, 3, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 4: "muted", 5: "muted" },
            },
            { kind: "vars", items: [{ name: "result", value: "2" }] },
          ],
        },
        {
          title: "Return 2 in O(n)",
          body:
            "All buckets processed; `result = 2` is the maximum element achievable.\n\nCounting the values and sweeping the buckets is linear - no comparison sort needed.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
