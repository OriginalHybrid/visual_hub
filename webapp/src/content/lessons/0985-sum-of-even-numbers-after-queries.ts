import type { Lesson } from "../../lib/types";

export const sumOfEvenNumbersAfterQueries: Lesson = {
  question: 985,
  statement:
    "You are given an integer array `nums` and an array `queries`, where `queries[i] = [val, index]`. For each query, add `val` to `nums[index]`, then compute the sum of all even values in `nums` (negative evens count too). Return an array with the answer after every query.",
  example: {
    input: "nums = [1, 2, 3, 4], queries = [[1, 0], [-3, 1], [-4, 0], [2, 3]]",
    output: "[8, 6, 2, 4]",
    explanation:
      "After each query nums is [2,2,3,4], [2,-1,3,4], [-2,-1,3,4], [-2,-1,3,6] and the even sums are 8, 6, 2, 4.",
  },
  tags: ["Array", "Simulation"],
  approaches: [
    {
      id: "apply-then-rescan",
      name: "Apply then rescan",
      tagline: "Do exactly what the statement says: change one cell, then walk the whole array to add up the evens.",
      time: "O(n·q)",
      space: "O(1) extra",
      pseudocode: [
        "answer = []",
        "for val, i in queries:",
        "    nums[i] += val",
        "    total = 0",
        "    for x in nums:",
        "        if x is even: total += x",
        "    answer.append(total)",
        "return answer",
      ],
      code: `def sum_even_after_queries(nums, queries):
    answer = []
    for val, i in queries:
        nums[i] += val
        total = 0
        for x in nums:
            if x % 2 == 0:
                total += x
        answer.append(total)
    return answer`,
      steps: [
        {
          title: "Update first, then rescan",
          body:
            "Each query `[val, i]` permanently changes one cell: `nums[i] += val`. After that change we must report the sum of all even values - so the most literal solution does exactly that, rescanning the array every time.\n\nThere are 4 queries and 4 cells: watch the first query in detail, then the rest more quickly.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4] },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [1, 0],
                [-3, 1],
                [-4, 0],
                [2, 3],
              ],
              caption: "each row is [val, index]",
            },
            { kind: "vars", label: "answer", items: [{ name: "collected", value: "[]" }] },
          ],
        },
        {
          title: "Query [1, 0]: compute 1 + 1",
          body:
            "The first query adds `val = 1` to `nums[0]`. Before touching the array, just do the arithmetic: `nums[0] + val = 1 + 1 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4], states: { 0: "active" } },
            { kind: "calc", label: "nums[0] + val", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [1, 0],
                [-3, 1],
                [-4, 0],
                [2, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
          ],
        },
        {
          title: "Write nums[0] = 2",
          body: "The cell changes from odd 1 to even 2 - which changes the even sum.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [2, 2, 3, 4], states: { 0: "found" } },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [1, 0],
                [-3, 1],
                [-4, 0],
                [2, 3],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
          ],
        },
        {
          title: "Scan: 2 is even → total = 2",
          body:
            "`total` resets to 0, then every value is tested with `x % 2 == 0`. The first value is `x = nums[0] = 2`: even, so `total = 0 + 2 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [2, 2, 3, 4], states: { 0: "compare" } },
            { kind: "calc", label: "total + x", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Another 2 → total = 4",
          body: "`nums[1] = 2` is even too: `total = 2 + 2 = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [2, 2, 3, 4], states: { 0: "visited", 1: "compare" } },
            { kind: "calc", label: "total + x", left: "2", op: "+", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "3 is odd → skip",
          body:
            "`3 % 2 = 1`, so the `if` is false and `total` stays 4. Odd values never join the sum.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [2, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "compare" } },
            { kind: "calc", label: "x % 2", left: "3", op: "%", right: "2", result: "1", verdictText: "odd → skip" },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "4 is even → total = 8, append",
          body:
            "`total = 4 + 4 = 8` and the scan is finished, so `answer.append(8)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "found" },
            },
            { kind: "calc", label: "total + x", left: "4", op: "+", right: "4", result: "8" },
            { kind: "vars", label: "answer", items: [{ name: "collected", value: "[8]", state: "found" }] },
          ],
        },
        {
          title: "Query [-3, 1]: 2 + (-3) = -1",
          body:
            "Update `nums[1]`: `2 + (-3) = -1`. Rescanning, only 2 and 4 are even: `2 + 4 = 6`, so append 6.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, -1, 3, 4],
              states: { 0: "found", 1: "active", 3: "found" },
            },
            { kind: "calc", label: "nums[1] + val", left: "2", op: "+", right: "(-3)", result: "-1" },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [1, 0],
                [-3, 1],
                [-4, 0],
                [2, 3],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "active", "1,1": "active" },
            },
            { kind: "vars", label: "answer", items: [{ name: "collected", value: "[8, 6]", state: "found" }] },
          ],
        },
        {
          title: "Query [-4, 0]: 2 + (-4) = -2",
          body:
            "`nums[0]` becomes -2. The evens are now -2 and 4: `-2 + 4 = 2`, so append 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, -1, 3, 4],
              states: { 0: "active", 3: "found" },
            },
            { kind: "calc", label: "nums[0] + val", left: "2", op: "+", right: "(-4)", result: "-2" },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [1, 0],
                [-3, 1],
                [-4, 0],
                [2, 3],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "active",
                "2,1": "active",
              },
            },
            { kind: "vars", label: "answer", items: [{ name: "collected", value: "[8, 6, 2]", state: "found" }] },
          ],
        },
        {
          title: "Query [2, 3]: 4 + 2 = 6",
          body:
            "Last query: `nums[3]` becomes 6. The evens are -2 and 6: `-2 + 6 = 4`, so append 4.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "The cost adds up",
            text: "Every query rescans every cell: n·q checks. With n = 100,000 and q = 100,000 that is 10 billion - the next approach fixes exactly this.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, -1, 3, 6],
              states: { 0: "found", 3: "active" },
            },
            { kind: "calc", label: "nums[3] + val", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "matrix",
              label: "queries",
              rows: [
                [1, 0],
                [-3, 1],
                [-4, 0],
                [2, 3],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "3,0": "active",
                "3,1": "active",
              },
            },
            { kind: "vars", label: "answer", items: [{ name: "collected", value: "[8, 6, 2, 4]", state: "found" }] },
          ],
        },
        {
          title: "Return [8, 6, 2, 4]",
          body: "All four queries are answered. Correct, but each answer paid for a full scan.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, -1, 3, 6],
              states: { 0: "found", 1: "out", 2: "out", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[8, 6, 2, 4]", sub: "O(n·q) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "running-even-sum",
      name: "Running even sum",
      tagline: "Keep the even total alive: remove the old value if it was even, add the new one if it is.",
      time: "O(n + q)",
      space: "O(1) extra",
      pseudocode: [
        "total = sum of even values in nums",
        "answer = []",
        "for val, i in queries:",
        "    if nums[i] is even: total -= nums[i]",
        "    nums[i] += val",
        "    if nums[i] is even: total += nums[i]",
        "    answer.append(total)",
        "return answer",
      ],
      code: `def sum_even_after_queries(nums, queries):
    total = sum(x for x in nums if x % 2 == 0)
    answer = []
    for val, i in queries:
        if nums[i] % 2 == 0:
            total -= nums[i]
        nums[i] += val
        if nums[i] % 2 == 0:
            total += nums[i]
        answer.append(total)
    return answer`,
      steps: [
        {
          title: "Keep the even sum alive",
          body:
            "Instead of rescanning, keep one number `total` = the sum of the current evens and patch it whenever a cell changes. Initially 2 and 4 are even: `2 + 4 = 6`.\n\nA cell can only affect `total` if it was even before the update or is even after it - that is the whole idea.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 4],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "found" },
            },
            { kind: "calc", label: "initial even sum", left: "2", op: "+", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Query [1, 0]: old 1 is odd",
          body:
            "`nums[0] = 1` is about to change. If it were even, its old value would be part of `total` and would have to be removed first. Check: `1 % 2 = 1` → odd, nothing to remove.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3, 4], states: { 0: "active", 1: "found", 3: "found" } },
            { kind: "calc", label: "old value % 2", left: "1", op: "%", right: "2", result: "1", verdictText: "odd → not in total" },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "Apply 1 + 1 = 2",
          body: "Now change the cell: `nums[0] = 1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [2, 2, 3, 4], states: { 0: "found", 1: "found", 3: "found" } },
            { kind: "calc", label: "nums[0] + val", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "New 2 is even → total = 8",
          body:
            "`2 % 2 = 0`, so the new value joins the total: `6 + 2 = 8`. Append 8 to the answers.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [2, 2, 3, 4], states: { 0: "active", 1: "found", 3: "found" } },
            { kind: "calc", label: "total + new value", left: "6", op: "+", right: "2", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "found" }] },
            { kind: "vars", label: "answer", items: [{ name: "collected", value: "[8]" }] },
          ],
        },
        {
          title: "Query [-3, 1]: remove old 2",
          body:
            "`nums[1] = 2` is even and sits inside `total`, so subtract it first: `8 - 2 = 6`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [2, 2, 3, 4], states: { 0: "found", 1: "active", 3: "found" } },
            { kind: "calc", label: "total − old value", left: "8", op: "−", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "Apply 2 + (-3) = -1 → skip",
          body:
            "The new value is -1, which is odd: it adds nothing back. Append 6.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums", values: [2, -1, 3, 4], states: { 0: "found", 1: "out", 3: "found" } },
            { kind: "calc", label: "nums[1] + val", left: "2", op: "+", right: "(-3)", result: "-1" },
            { kind: "vars", items: [{ name: "total", value: "6" }, { name: "-1 % 2", value: "1 → skip", state: "muted" }] },
            { kind: "vars", label: "answer", items: [{ name: "collected", value: "[8, 6]" }] },
          ],
        },
        {
          title: "Query [-4, 0]: remove old 2",
          body: "`nums[0] = 2` is even: `6 - 2 = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [2, -1, 3, 4], states: { 0: "active", 3: "found" } },
            { kind: "calc", label: "total − old value", left: "6", op: "−", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "Apply 2 - 4 = -2 → add -2",
          body:
            "The new value -2 is even, so it joins the total: `4 + (-2) = 2`. Append 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [-2, -1, 3, 4], states: { 0: "found", 3: "found" } },
            { kind: "calc", label: "nums[0] + val", left: "2", op: "+", right: "(-4)", result: "-2" },
            { kind: "calc", label: "total + new value", left: "4", op: "+", right: "(-2)", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
            { kind: "vars", label: "answer", items: [{ name: "collected", value: "[8, 6, 2]" }] },
          ],
        },
        {
          title: "Query [2, 3]: remove old 4",
          body: "`nums[3] = 4` is even: `2 - 4 = -2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [-2, -1, 3, 4], states: { 3: "active", 0: "found" } },
            { kind: "calc", label: "total − old value", left: "2", op: "−", right: "4", result: "-2" },
            { kind: "vars", items: [{ name: "total", value: "-2" }] },
          ],
        },
        {
          title: "Apply 4 + 2 = 6 → add 6",
          body:
            "`6` is even: `-2 + 6 = 4`. Append 4 - every query is done, and each cell was touched once.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [-2, -1, 3, 6], states: { 0: "found", 3: "active" } },
            { kind: "calc", label: "nums[3] + val", left: "4", op: "+", right: "2", result: "6" },
            { kind: "calc", label: "total + new value", left: "-2", op: "+", right: "6", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
            { kind: "vars", label: "answer", items: [{ name: "collected", value: "[8, 6, 2, 4]" }] },
          ],
        },
        {
          title: "Return [8, 6, 2, 4]",
          body:
            "One pass over `nums` to get the first total, then one O(1) patch per query - O(n + q) instead of O(n·q).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-2, -1, 3, 6],
              states: { 0: "found", 1: "out", 2: "out", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[8, 6, 2, 4]", sub: "O(n + q) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
