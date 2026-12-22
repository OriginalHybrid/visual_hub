import type { Lesson } from "../../lib/types";

export const sumOfSpecialEvenlySpacedElements: Lesson = {
  question: 1714,
  statement:
    "You are given a 0-indexed integer array `nums` of `n` non-negative integers and an array `queries`, where `queries[i] = [x, y]`. For each query, sum every `nums[j]` with `x <= j < n` and `(j - x)` divisible by `y` - start at `x` and jump by `y` - and return all answers modulo 10^9 + 7.",
  example: {
    input: "nums = [0,1,2,3,4,5,6,7], queries = [[0,3],[5,1],[4,2]]",
    output: "[9,18,10]",
    explanation: "[0,3]: 0+3+6 = 9 · [5,1]: 5+6+7 = 18 · [4,2]: 4+6 = 10",
  },
  tags: ["Array", "Sqrt Decomposition", "Prefix Sum"],
  approaches: [
    {
      id: "direct-summation",
      name: "Direct summation",
      tagline: "For each query, literally jump x, x+y, x+2y, ... and add the cells.",
      time: "O(q · n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "result = []",
        "for x, y in queries:",
        "    total = 0",
        "    for j in range(x, len(nums), y):",
        "        total = (total + nums[j]) % MOD",
        "    result.append(total)",
        "return result",
      ],
      code: `def solve(nums, queries):
    MOD = 10**9 + 7
    result = []
    for x, y in queries:
        total = 0
        for j in range(x, len(nums), y):
            total = (total + nums[j]) % MOD
        result.append(total)
    return result`,
      steps: [
        {
          title: "Each query is a jump list",
          body:
            "For `[x, y]` we visit `x, x+y, x+2y, ...` while the index stays below `n`, and add those cells. The example has three queries on `nums = [0, 1, 2, 3, 4, 5, 6, 7]`.\n\nDo exactly what the definition says - no shortcuts yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "queries",
              rows: [
                ["x", "y"],
                ["0", "3"],
                ["5", "1"],
                ["4", "2"],
              ],
              states: { "1,0": "active", "1,1": "active" },
              caption: "each row is one query",
            },
            { kind: "vars", items: [{ name: "n", value: "8" }, { name: "MOD", value: "10**9 + 7" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "[0,3]: j = 0 → total 0",
          body:
            "`total` starts at 0 and `j` starts at `x = 0`. Add the first cell: `0 + nums[0] = 0 + 0 = 0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "x", value: "0" }, { name: "y", value: "3" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "j = 3: 0 + 3 = 3",
          body:
            "`j` advances by `y`: `j = 0 + 3 = 3`. Add that cell - `0 + 3 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "visited", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "j = 6: 3 + 6 = 9 → append",
          body:
            "One more jump: `j = 6`, so `3 + 6 = 9`. The next index would be 9, which is not below 8 - the loop ends and the query answer 9 is appended to `result`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "visited", 3: "visited", 6: "found" },
              pointers: [{ name: "j", index: 6 }],
            },
            { kind: "calc", left: "3", op: "+", right: "6", result: "9" },
            { kind: "stack", label: "result", items: [{ value: "9", state: "found" }], topLabel: "new" },
          ],
        },
        {
          title: "[5,1]: j = 5 → total 5",
          body:
            "Next query: `x = 5`, `y = 1`. `total` resets to 0 and the first cell is `nums[5] = 5`, so `0 + 5 = 5`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 5: "active" },
              pointers: [{ name: "j", index: 5 }],
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "x", value: "5" }, { name: "y", value: "1" }, { name: "total", value: "5" }] },
          ],
        },
        {
          title: "j = 6: 5 + 6 = 11",
          body:
            "Step by 1: `j = 6`. Add it: `5 + 6 = 11`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 5: "visited", 6: "active" },
              pointers: [{ name: "j", index: 6 }],
            },
            { kind: "calc", left: "5", op: "+", right: "6", result: "11" },
          ],
        },
        {
          title: "j = 7: 11 + 7 = 18 → append",
          body:
            "`11 + 7 = 18`. The next index is 8, not below 8, so the query ends and 18 is pushed.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 5: "visited", 6: "visited", 7: "found" },
              pointers: [{ name: "j", index: 7 }],
            },
            { kind: "calc", left: "11", op: "+", right: "7", result: "18" },
            { kind: "stack", label: "result", items: [{ value: "18", state: "found" }, { value: "9" }], topLabel: "new" },
          ],
        },
        {
          title: "[4,2]: j = 4 → total 4",
          body:
            "Last query: `x = 4`, `y = 2`. First cell: `0 + 4 = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "x", value: "4" }, { name: "y", value: "2" }, { name: "total", value: "4" }] },
          ],
        },
        {
          title: "j = 6: 4 + 6 = 10 → append",
          body:
            "`j = 6`, and `4 + 6 = 10`. The next index 8 is out of range, so 10 is appended. `result = [9, 18, 10]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 4: "visited", 6: "found" },
              pointers: [{ name: "j", index: 6 }],
            },
            { kind: "calc", left: "4", op: "+", right: "6", result: "10" },
            { kind: "stack", label: "result", items: [{ value: "10", state: "found" }, { value: "18" }, { value: "9" }], topLabel: "new" },
          ],
        },
        {
          title: "Answer [9, 18, 10]",
          body:
            "Every query walked its own jump list. A query with `y = 1` touches all `n` cells, so the worst case is O(q · n) - with 150,000 queries over 50,000 numbers that is far too slow.\n\nThe waste: small-step queries re-add the same long lists again and again.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "[9, 18, 10]", sub: "0+3+6 · 5+6+7 · 4+6" },
          ],
        },
      ],
    },
    {
      id: "sqrt-decomposition",
      name: "Sqrt decomposition",
      tagline: "Small steps get cached prefix sums; large steps are short enough to walk.",
      time: "O(n√n + q√n)",
      space: "O(n√n)",
      pseudocode: [
        "MOD = 10**9 + 7; n = len(nums); B = isqrt(n)",
        "prefix = {}      # (start, step) -> prefix sums of nums[start], nums[start+step], ...",
        "result = []",
        "for x, y in queries:",
        "    if y > B:                     # about n/y terms - short enough to walk",
        "        total = sum(nums[x::y]) % MOD",
        "    else:                         # many terms: reuse a class prefix",
        "        begin = x % y",
        "        if (begin, y) not in prefix:",
        "            prefix[(begin, y)] = [0] + running sums of nums[begin::y]",
        "        total = (prefix[(begin, y)][-1] - prefix[(begin, y)][x // y]) % MOD",
        "    result.append(total)",
        "return result",
      ],
      code: `from math import isqrt

def solve(nums, queries):
    MOD = 10**9 + 7
    n = len(nums)
    B = isqrt(n)
    prefix = {}
    result = []
    for x, y in queries:
        if y > B:
            total = sum(nums[x::y]) % MOD
        else:
            begin = x % y
            if (begin, y) not in prefix:
                prefix[(begin, y)] = [0]
                for i in range(begin, n, y):
                    prefix[(begin, y)].append((prefix[(begin, y)][-1] + nums[i]) % MOD)
            total = (prefix[(begin, y)][-1] - prefix[(begin, y)][x // y]) % MOD
        result.append(total)
    return result`,
      steps: [
        {
          title: "Split queries by step size",
          body:
            "With `B = isqrt(n)` there are two kinds of query. A large step `y > B` visits fewer than `n/y < B` cells - cheap to walk. A small step visits up to `n` cells - so those sums are precomputed once and reused.\n\nFor `n = 8`: `B = isqrt(8) = 2`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "8" }, { name: "B", value: "2" }, { name: "small y", value: "1, 2" }, { name: "large y", value: "3, 4, ..." }] },
          ],
        },
        {
          title: "[0,3]: 3 > 2 → step directly",
          body:
            "The first query has `y = 3`, bigger than `B`. Only 3 terms fit in the array (`0, 3, 6`), so walking it is cheaper than any precomputation.\n\n`prefix` stays empty and `result` starts empty.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            { kind: "hash", label: "prefix", entries: [], emptyHint: "nothing cached yet" },
            { kind: "stack", label: "result", items: [] },
          ],
        },
        {
          title: "Sum the jumped cells: 0 + 3 + 6",
          body:
            "`nums[0::3]` is `nums[0], nums[3], nums[6] = 0, 3, 6`.\n\nAdd them: `0 + 3 = 3`, then `3 + 6 = 9`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "visited", 3: "visited", 6: "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "6", result: "9" },
            { kind: "vars", items: [{ name: "total", value: "9" }] },
          ],
        },
        {
          title: "[5,1]: small step, begin = 0",
          body:
            "`y = 1 <= B`, so the other branch. `begin = x % y = 5 % 1 = 0`: the class is every index `0, 1, 2, ...`. Nothing is cached for `(0, 1)` yet.\n\n`x // y = 5` will be the cut point inside the class.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "1", op: "<=", right: "2", result: "True" },
            { kind: "calc", left: "5", op: "%", right: "1", result: "0" },
            { kind: "hash", label: "prefix", entries: [], emptyHint: "(0, 1) not cached" },
            { kind: "vars", items: [{ name: "x", value: "5" }, { name: "y", value: "1" }, { name: "x // y", value: "5" }] },
          ],
        },
        {
          title: "Build the class prefix for (0, 1)",
          body:
            "Walk `nums[0::1]` once and keep running sums: `prefix[k]` = sum of the first `k` class elements. The last entry is 28 = sum of all 8 values, and `prefix[5] = 10 = 0+1+2+3+4`.\n\nStored under `(0, 1)`, it is reused by every later query of the same class.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "prefix[(0, 1)]",
              values: [0, 0, 1, 3, 6, 10, 15, 21, 28],
              states: { 5: "compare", 8: "found" },
            },
            { kind: "calc", left: "21", op: "+", right: "7", result: "28" },
          ],
        },
        {
          title: "total = 28 - 10 = 18",
          body:
            "The last prefix entry is the total of the whole class, and `prefix[x // y] = prefix[5] = 10` is everything before `x = 5`.\n\nSubtract: `28 - 10 = 18` - exactly `5 + 6 + 7`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "28", op: "−", right: "10", result: "18" },
            {
              kind: "hash",
              label: "prefix",
              entries: [{ key: "(0, 1)", value: "[0, 0, 1, 3, 6, 10, 15, 21, 28]", state: "found" }],
            },
            { kind: "stack", label: "result", items: [{ value: "18", state: "found" }, { value: "9" }], topLabel: "new" },
          ],
        },
        {
          title: "[4,2]: begin = 0 again",
          body:
            "`y = 2 <= 2` and `begin = 4 % 2 = 0` - the even indexes `0, 2, 4, 6`. The class `(0, 2)` is not cached yet, only `(0, 1)` is.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "4", op: "%", right: "2", result: "0" },
            {
              kind: "hash",
              label: "prefix",
              entries: [{ key: "(0, 1)", value: "[0, 0, 1, 3, 6, 10, 15, 21, 28]" }],
            },
            { kind: "vars", items: [{ name: "x", value: "4" }, { name: "y", value: "2" }, { name: "(0, 2) cached?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Build the prefix for (0, 2)",
          body:
            "Running sums over `nums[0], nums[2], nums[4], nums[6] = 0, 2, 4, 6` give `[0, 0, 2, 6, 12]`.\n\n`prefix[2] = 2 = 0 + 2` is everything before index 4 in this class.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "prefix[(0, 2)]",
              values: [0, 0, 2, 6, 12],
              states: { 2: "compare", 4: "found" },
            },
            { kind: "calc", left: "6", op: "+", right: "6", result: "12" },
          ],
        },
        {
          title: "total = 12 - 2 = 10",
          body:
            "`12 - 2 = 10` - the sum of `nums[4]` and `nums[6]`. All three queries are done.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "12", op: "−", right: "2", result: "10" },
            {
              kind: "hash",
              label: "prefix",
              entries: [
                { key: "(0, 1)", value: "[0, 0, 1, 3, 6, 10, 15, 21, 28]" },
                { key: "(0, 2)", value: "[0, 0, 2, 6, 12]", state: "found" },
              ],
            },
            { kind: "stack", label: "result", items: [{ value: "10", state: "found" }, { value: "18" }, { value: "9" }], topLabel: "new" },
          ],
        },
        {
          title: "Answer [9, 18, 10]",
          body:
            "Precomputing all classes of one small step size costs O(n), and there are at most √n of them: O(n√n) in total. Each large-step query is O(√n), so the whole run is about √n times faster than the direct version.\n\nSpace: O(n√n) cached sums in the worst case.",
          pseudoLine: 13,
          codeLine: 20,
          note: {
            kind: "tip",
            title: "Why the prefix subtraction works",
            text: "prefix[k] is the sum of the first k elements of the class. The class total minus the first x // y elements leaves exactly the terms from x onward - the ones the query wants.",
          },
          visual: [
            { kind: "answer", label: "return", value: "[9, 18, 10]", sub: "matches LeetCode's output" },
          ],
        },
      ],
    },
  ],
};
