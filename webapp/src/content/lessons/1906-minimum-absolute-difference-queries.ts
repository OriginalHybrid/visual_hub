import type { Lesson } from "../../lib/types";

export const minimumAbsoluteDifferenceQueries: Lesson = {
  question: 1906,
  statement:
    "The minimum absolute difference of an array `a` is the minimum of `|a[i] - a[j]|` over all pairs `i < j` with `a[i] != a[j]`; if every element is equal it is `-1`. Given `nums` and `queries` where `queries[i] = [li, ri]`, return an array `ans` where `ans[i]` is the minimum absolute difference of the subarray `nums[li..ri]`.",
  example: {
    input: "nums = [1,3,4,8], queries = [[0,1],[1,2],[2,3],[0,3]]",
    output: "[2,1,4,1]",
    explanation:
      "[0,1] → [1,3] → 2; [1,2] → [3,4] → 1; [2,3] → [4,8] → 4; [0,3] → [1,3,4,8] → the smallest gap is 4 − 3 = 1.",
  },
  tags: ["Array", "Prefix Sum", "Binary Search"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every query, slice the subarray, deduplicate, sort, and take the smallest neighbour gap.",
      time: "O(q · n log n)",
      space: "O(n)",
      pseudocode: [
        "ans = []",
        "for l, r in queries:",
        "    sub = sorted(set(nums[l:r + 1]))",
        "    if len(sub) < 2:",
        "        ans.append(-1)",
        "        continue",
        "    best = min of adjacent gaps in sub",
        "    ans.append(best)",
        "return ans",
      ],
      code: `def min_difference(nums, queries):
    ans = []
    for l, r in queries:
        sub = sorted(set(nums[l:r + 1]))
        if len(sub) < 2:
            ans.append(-1)
            continue
        best = min(b - a for a, b in zip(sub, sub[1:]))
        ans.append(best)
    return ans`,
      steps: [
        {
          title: "Each query is its own little problem",
          body:
            "`nums = [1, 3, 4, 8]` and four queries. The most literal plan: for every query cut out the subarray, remove duplicates, sort it, and inspect the gaps between neighbours.\n\n`ans` collects one answer per query.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 4, 8] },
            {
              kind: "vars",
              items: [
                { name: "queries", value: "4 ranges" },
                { name: "ans", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Query [0,1]: cut and clean",
          body:
            "The first query is `[l, r] = [0, 1]`, so the subarray is `nums[0..1] = [1, 3]` - both endpoints included.\n\n`set` drops duplicates and `sorted` orders the values; here nothing changes: `sub = [1, 3]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 8],
              window: { from: 0, to: 1 },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 1, tone: "mint" },
              ],
            },
            { kind: "array", label: "sub = sorted(set(...))", values: [1, 3] },
          ],
        },
        {
          title: "Two values → one gap: 3 − 1 = 2",
          body:
            "`len(sub) = 2`, so the `len(sub) < 2` guard is False and we compute the smallest adjacent gap.\n\nWith a single pair there is nothing to compare: `best = 2`, appended to `ans`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "ans", value: "[2]" }] },
          ],
        },
        {
          title: "Query [1,2] → 4 − 3 = 1",
          body:
            "The window slides one step right: `nums[1..2] = [3, 4]`, already clean as `[3, 4]`.\n\nOne gap again: `best = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 8],
              window: { from: 1, to: 2 },
              pointers: [
                { name: "l", index: 1 },
                { name: "r", index: 2, tone: "mint" },
              ],
            },
            { kind: "array", label: "sub", values: [3, 4] },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "ans", value: "[2, 1]" }] },
          ],
        },
        {
          title: "Query [2,3] → 8 − 4 = 4",
          body: "`nums[2..3] = [4, 8]` → `sub = [4, 8]` → the only gap is 4.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 8],
              window: { from: 2, to: 3 },
              pointers: [
                { name: "l", index: 2 },
                { name: "r", index: 3, tone: "mint" },
              ],
            },
            { kind: "array", label: "sub", values: [4, 8] },
            { kind: "calc", left: "8", op: "−", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "ans", value: "[2, 1, 4]" }] },
          ],
        },
        {
          title: "Query [0,3]: four values, three gaps",
          body:
            "The whole array: `sub = [1, 3, 4, 8]`. The gaps are `3−1 = 2`, `4−3 = 1` and `8−4 = 4` - the generator keeps the smallest, 1.\n\n`ans` becomes `[2, 1, 4, 1]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 4, 8],
              window: { from: 0, to: 3 },
            },
            {
              kind: "array",
              label: "sub",
              values: [1, 3, 4, 8],
              states: { 1: "compare", 2: "found" },
              connectors: [{ from: 1, to: 2, label: "4 − 3 = 1", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "adjacent gaps",
              entries: [
                { key: "3 − 1", value: "2" },
                { key: "4 − 3", value: "1", state: "found" },
                { key: "8 − 4", value: "4" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "match", verdictText: "smallest gap → best = 1" },
          ],
        },
        {
          title: "Return [2,1,4,1]",
          body:
            "Slicing, deduplicating and sorting once per query costs O(n log n) each - fine for small inputs, wasteful when many queries cover the same array.\n\nNotice that all we ever need is which values appear in a range - that is what the next approaches exploit.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "[2, 1, 4, 1]", sub: "one answer per query" },
          ],
        },
      ],
    },
    {
      id: "positions-bisect",
      name: "Positions + binary search",
      tagline: "Index every value's positions once; a query just asks whether each value has a position inside [l, r].",
      time: "O(n + 100 · q · log n)",
      space: "O(n)",
      pseudocode: [
        "pos = 101 empty lists",
        "for i, v in enumerate(nums):",
        "    pos[v].append(i)",
        "ans = []",
        "for l, r in queries:",
        "    best, prev = INF, -1",
        "    for v in 1..100:",
        "        k = bisect_left(pos[v], l)",
        "        if k == len(pos[v]) or pos[v][k] > r: continue",
        "        if prev != -1: best = min(best, v - prev)",
        "        prev = v",
        "    ans.append(best if best != INF else -1)",
        "return ans",
      ],
      code: `from bisect import bisect_left

def min_difference(nums, queries):
    pos = [[] for _ in range(101)]
    for i, v in enumerate(nums):
        pos[v].append(i)
    ans = []
    for l, r in queries:
        best, prev = float("inf"), -1
        for v in range(1, 101):
            k = bisect_left(pos[v], l)
            if k == len(pos[v]) or pos[v][k] > r:
                continue
            if prev != -1:
                best = min(best, v - prev)
            prev = v
        ans.append(best if best < float("inf") else -1)
    return ans`,
      steps: [
        {
          title: "Bucket every index by value",
          body:
            "Values are bounded by 100, so each value gets its own sorted list of positions: `pos[1] = [0]`, `pos[3] = [1]`, `pos[4] = [2]`, `pos[8] = [3]`.\n\nA value that never appears keeps an empty list - that is the whole index.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 4, 8] },
            {
              kind: "hash",
              label: "pos (97 more lists are empty)",
              entries: [
                { key: "1", value: "[0]" },
                { key: "3", value: "[1]" },
                { key: "4", value: "[2]" },
                { key: "8", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "Query [0,3]: is 1 inside?",
          body:
            "Value `v` occurs in `nums[l..r]` iff some position of `pos[v]` lies in `[l, r]`. The first candidate is `bisect_left(pos[v], l)` - the first position ≥ l.\n\n`bisect_left([0], 0) = 0` and `pos[1][0] = 0 ≤ 3` → 1 is inside. `prev` was -1, so there is no gap yet; `prev` becomes 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "1", value: "[0]", state: "found" },
                { key: "3", value: "[1]" },
                { key: "4", value: "[2]" },
                { key: "8", value: "[3]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "l", value: "0" },
                { name: "r", value: "3" },
                { name: "k = bisect_left(pos[1], 0)", value: "0" },
                { name: "prev", value: "1" },
              ],
            },
          ],
        },
        {
          title: "v = 3 → gap 2",
          body:
            "`bisect_left([1], 0) = 0` and `pos[3][0] = 1 ≤ 3` → 3 is inside. `prev = 1` is set, so `best = min(∞, 3 - 1) = 2`.\n\n`prev` moves to 3.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2" },
                { name: "prev", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "v = 4 → best = 1",
          body: "`pos[4] = [2]`, and 2 ≤ 3. The gap `4 - 3 = 1` beats 2, so `best` drops to 1.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "match", verdictText: "1 < 2 → new best" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "found" },
                { name: "prev", value: "4" },
              ],
            },
          ],
        },
        {
          title: "v = 8 → gap 4 loses",
          body: "`pos[8] = [3]` is also inside, but `8 - 4 = 4` is bigger than the current best 1 - keep 1.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "4", result: "4", verdict: "too-big", verdictText: "4 > best 1 → keep 1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Query [1,2]: 1 is skipped",
          body:
            "Now `l = 1, r = 2`. For v = 1: `bisect_left([0], 1) = 1`, which equals `len(pos[1])` - there is no position ≥ 1, so `continue`.\n\nThe single 1 sits at index 0, outside the window.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "1", value: "[0] → no index ≥ 1", state: "muted" },
                { key: "3", value: "[1]" },
                { key: "4", value: "[2]" },
                { key: "8", value: "[3]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "l", value: "1" },
                { name: "r", value: "2" },
                { name: "prev", value: "-1 (reset)" },
              ],
            },
          ],
        },
        {
          title: "v = 3, 4 → best = 1",
          body:
            "3 is at index 1 and 4 at index 2 - both inside [1,2]. `prev = 3`, then the gap `4 - 3 = 1` sets best.\n\nSo query [1,2] answers 1.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "hash",
              label: "ans so far",
              entries: [
                { key: "[0,3]", value: "1" },
                { key: "[1,2]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return [2,1,4,1]",
          body:
            "The other windows follow the same pattern: [0,1] sees only 1 and 3 → 2, and [2,3] sees only 4 and 8 → 4.\n\nEach query scans at most 100 values with a binary search each - no slicing, no sorting.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "ans",
              entries: [
                { key: "[0,1]", value: "2" },
                { key: "[1,2]", value: "1" },
                { key: "[2,3]", value: "4" },
                { key: "[0,3]", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 1, 4, 1]", sub: "O(n + 100·q·log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "prefix-counts",
      name: "Prefix counts",
      tagline: "prefix[k][v] counts value v in nums[:k], so presence in any range is one subtraction.",
      time: "O(100 · (n + q))",
      space: "O(100 · n)",
      pseudocode: [
        "prefix = [row of 101 zeros]",
        "for v in nums:",
        "    row = copy of prefix[-1]",
        "    row[v] += 1",
        "    prefix.append(row)",
        "ans = []",
        "for l, r in queries:",
        "    best, prev = INF, -1",
        "    for v in 1..100:",
        "        if prefix[r + 1][v] == prefix[l][v]: continue",
        "        if prev != -1: best = min(best, v - prev)",
        "        prev = v",
        "    ans.append(best if best != INF else -1)",
        "return ans",
      ],
      code: `def min_difference(nums, queries):
    prefix = [[0] * 101]
    for v in nums:
        row = prefix[-1][:]
        row[v] += 1
        prefix.append(row)
    ans = []
    for l, r in queries:
        best, prev = float("inf"), -1
        for v in range(1, 101):
            if prefix[r + 1][v] == prefix[l][v]:
                continue
            if prev != -1:
                best = min(best, v - prev)
            prev = v
        ans.append(best if best < float("inf") else -1)
    return ans`,
      steps: [
        {
          title: "prefix[k] counts nums[:k]",
          body:
            "Build cumulative rows: `prefix[k][v]` is how many times value `v` appears among the first `k` elements. Each new row is a copy of the previous one with a single counter bumped.\n\nOnly columns 1, 3, 4 and 8 are shown - every other value stays 0 for this array.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 0, 0, 0],
                [1, 0, 0, 0],
                [1, 1, 0, 0],
                [1, 1, 1, 0],
                [1, 1, 1, 1],
              ],
              states: { "4,0": "active", "4,1": "active", "4,2": "active", "4,3": "active" },
              caption: "row k = prefix[k] · column order: values 1, 3, 4, 8",
            },
          ],
        },
        {
          title: "Query [0,3]: count of 1 = 1",
          body:
            "Value `v` occurs in `nums[l..r]` iff `prefix[r + 1][v] - prefix[l][v] > 0`. For v = 1: `prefix[4][1] - prefix[0][1] = 1 - 0 = 1` → present.\n\nFor the whole range every value is present, of course.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 0, 0, 0],
                [1, 0, 0, 0],
                [1, 1, 0, 0],
                [1, 1, 1, 0],
                [1, 1, 1, 1],
              ],
              states: { "0,0": "muted", "4,0": "active" },
              caption: "value 1: row 4 minus row 0",
            },
            { kind: "calc", label: "count of 1 in [0,3]", left: "1", op: "−", right: "0", result: "1", verdict: "match", verdictText: "count > 0 → 1 is present" },
          ],
        },
        {
          title: "v = 3 → best = 2",
          body:
            "3 is present too, so `prev = 1` produces the first gap: `best = min(∞, 3 - 1) = 2`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2" }, { name: "prev", value: "3" }] },
          ],
        },
        {
          title: "v = 4 → best = 1",
          body: "The gap `4 - 3 = 1` beats 2, so `best` becomes 1.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "3", result: "1", verdict: "match", verdictText: "1 < 2 → new best" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }, { name: "prev", value: "4" }] },
          ],
        },
        {
          title: "v = 8 → gap 4 loses",
          body: "`8 - 4 = 4` is larger than best 1 - nothing changes.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "4", result: "4", verdict: "too-big", verdictText: "4 > best 1 → keep 1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Query [1,2]: equal counts → absent",
          body:
            "For v = 1 with `l = 1, r = 2`: `prefix[3][1] - prefix[1][1] = 1 - 1 = 0`. Both rows count the single 1, so the difference is 0 - the value is absent from the window even though it exists before it.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "prefix",
              rows: [
                [0, 0, 0, 0],
                [1, 0, 0, 0],
                [1, 1, 0, 0],
                [1, 1, 1, 0],
                [1, 1, 1, 1],
              ],
              states: { "1,0": "muted", "3,0": "muted" },
              caption: "value 1: row 3 minus row 1",
            },
            { kind: "calc", label: "count of 1 in [1,2]", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "decision", value: "equal → skip", state: "muted" }] },
          ],
        },
        {
          title: "v = 3, 4 → best = 1",
          body:
            "3 and 4 both occur in [1,2] (each counted once), so `prev = 3` and then `4 - 3 = 1` sets best.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "hash",
              label: "ans so far",
              entries: [
                { key: "[0,3]", value: "1" },
                { key: "[1,2]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return [2,1,4,1]",
          body:
            "Same answers as before, but each query is now a loop over 100 values with O(1) work inside - and the prefix table answers any range instantly.\n\n[0,1] sees only 1 and 3 → 2, and [2,3] sees only 4 and 8 → 4.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "ans",
              entries: [
                { key: "[0,1]", value: "2" },
                { key: "[1,2]", value: "1" },
                { key: "[2,3]", value: "4" },
                { key: "[0,3]", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 1, 4, 1]", sub: "O(100·(n + q)) time · O(100·n) space" },
          ],
        },
      ],
    },
  ],
};
