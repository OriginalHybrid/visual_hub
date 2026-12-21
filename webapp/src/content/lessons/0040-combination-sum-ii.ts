import type { Lesson } from "../../lib/types";

export const combinationSumII: Lesson = {
  question: 40,
  statement:
    "Given a collection of candidate numbers `candidates` and a `target`, return every unique combination of candidates that sums to `target`. Each candidate may be used at most once per combination, and the result must not contain duplicate combinations - two equal-valued candidates at different indexes still count as a duplicate.",
  example: {
    input: "candidates = [10, 1, 2, 7, 6, 1, 5], target = 8",
    output: "[[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]",
    explanation: "The two 1s are different indexes, but [1, 2, 5] built from either of them is the same combination - it appears once.",
  },
  tags: ["Array", "Backtracking", "Sorting"],
  approaches: [
    {
      id: "all-subsets",
      name: "Every subset",
      tagline: "Enumerate all 2^n index subsets, keep the ones that sum to the target, dedupe with a set.",
      time: "O(2ⁿ · n)",
      space: "O(2ⁿ) for the result set",
      pseudocode: [
        "result = set()",
        "for mask in 0 .. 2^n - 1:",
        "    subset, total = [], 0",
        "    for i in 0 .. n-1:",
        "        if bit i of mask is set:",
        "            subset.append(candidates[i])",
        "            total += candidates[i]",
        "    if total == target:",
        "        result.add(tuple(sorted(subset)))",
        "return [list(c) for c in result]",
      ],
      code: `def combination_sum2(candidates, target):
    n = len(candidates)
    result = set()
    for mask in range(1 << n):
        subset, total = [], 0
        for i in range(n):
            if mask & (1 << i):
                subset.append(candidates[i])
                total += candidates[i]
        if total == target:
            result.add(tuple(sorted(subset)))
    return [list(c) for c in result]`,
      steps: [
        {
          title: "128 subsets for 7 candidates",
          body:
            "A combination is just a subset of indexes, and a subset is a bitmask: bit `i` set means `candidates[i]` is taken. For `n = 7` there are `2^7 = 128` masks.\n\nSo the most literal algorithm: enumerate every mask, sum the values it selects, and keep the sums that equal the target.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [10, 1, 2, 7, 6, 1, 5],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "masks", value: "0 .. 127" },
                { name: "target", value: "8" },
              ],
            },
            { kind: "calc", label: "subsets", left: "2", op: "^", right: "7", result: "128" },
          ],
        },
        {
          title: "mask 0b0000011 takes 10 and 1",
          body:
            "Bits 0 and 1 are set, so `subset = [10, 1]`. Accumulate the sum: `10 + 1 = 11`.\n\nThat is only the raw total - whether it matches the target is a separate decision.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [10, 1, 2, 7, 6, 1, 5],
              states: { 0: "active", 1: "active" },
              caption: "bit 0 and bit 1 set",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0b0000011" },
                { name: "subset", value: "[10, 1]" },
                { name: "total", value: "11", state: "active" },
              ],
            },
            { kind: "calc", left: "10", op: "+", right: "1", result: "11" },
          ],
        },
        {
          title: "11 ≠ 8 → discard",
          body:
            "Now compare: `11 == 8` is false, so `result.add` never runs for this mask.\n\nThe mask loop simply moves on to the next bit pattern.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [10, 1, 2, 7, 6, 1, 5],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "hash", label: "result (set)", entries: [], emptyHint: "nothing added yet" },
            {
              kind: "calc",
              left: "11",
              op: "==",
              right: "8",
              result: "False",
              verdict: "too-big",
              verdictText: "not equal → skip this mask",
            },
          ],
        },
        {
          title: "Another mask: [1, 2] sums to 3",
          body:
            "A different mask selects `1` and `2`: `1 + 2 = 3`.\n\nAgain not 8 - most of the 128 masks die here.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [10, 1, 2, 7, 6, 1, 5],
              states: { 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0b0000110" },
                { name: "subset", value: "[1, 2]" },
                { name: "total", value: "3" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "mask for [1, 2, 5] sums to 8",
          body:
            "Bits 1, 2 and 6 are set: `1 + 2 + 5 = 8`.\n\nThis is the first mask whose total equals the target.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [10, 1, 2, 7, 6, 1, 5],
              states: { 1: "active", 2: "active", 6: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0b1000110" },
                { name: "subset", value: "[1, 2, 5]" },
                { name: "total", value: "8", state: "found" },
              ],
            },
            { kind: "calc", left: "1 + 2", op: "+", right: "5", result: "8" },
          ],
        },
        {
          title: "8 == 8 → store (1, 2, 5)",
          body:
            "The comparison passes, so the subset is stored - but as `tuple(sorted(subset))`, so `[5, 2, 1]` and `[1, 2, 5]` would land on the same key `(1, 2, 5)`.\n\nThe set is what prevents duplicate combinations in the output.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "result (set)",
              entries: [{ key: "(1, 2, 5)", value: "kept", state: "new" }],
            },
            {
              kind: "calc",
              left: "8",
              op: "==",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "add the sorted tuple",
            },
          ],
        },
        {
          title: "Same numbers again: [2, 1, 5]",
          body:
            "Bits 2, 5 and 6 select `[2, 1, 5]` - same numbers, different order, so the total is again 8. Sorted it is `(1, 2, 5)`, which is already in the set: nothing is added.\n\nThat is the weak spot. The set hides duplicates, but all 128 masks are still explored.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [10, 1, 2, 7, 6, 1, 5],
              states: { 2: "active", 5: "active", 6: "active" },
            },
            {
              kind: "hash",
              label: "result (set)",
              entries: [{ key: "(1, 2, 5)", value: "already there", state: "found" }],
            },
            { kind: "calc", left: "2 + 1", op: "+", right: "5", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "sorted", value: "(1, 2, 5)" },
                { name: "new?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "6 matches → 4 unique combinations",
          body:
            "Out of 128 masks, 6 subsets sum to 8. Two of them build `[1, 2, 5]` and two build `[1, 7]`, so the set keeps only 4 combinations.\n\nCorrect, but we paid for every subset - including the ones that overshot the target long before the end.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "matching subsets", value: "6" },
                { name: "unique", value: "4", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "(1, 1, 6)", value: "kept" },
                { key: "(1, 2, 5)", value: "kept" },
                { key: "(1, 7)", value: "kept" },
                { key: "(2, 6)", value: "kept" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]",
              sub: "O(2ⁿ · n) time",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-set",
      name: "DFS + set",
      tagline: "Grow combinations one pick at a time, stop when the remaining target hits 0, dedupe with a set.",
      time: "O(2ⁿ · n)",
      space: "O(n) recursion + output",
      pseudocode: [
        "result = set()",
        "def dfs(start, remaining, path):",
        "    if remaining == 0:",
        "        result.add(tuple(sorted(path)))",
        "        return",
        "    for i in start .. n-1:",
        "        if candidates[i] <= remaining:",
        "            path.append(candidates[i])",
        "            dfs(i + 1, remaining - candidates[i], path)",
        "            path.pop()",
        "dfs(0, target, [])",
        "return [list(c) for c in result]",
      ],
      code: `def combination_sum2(candidates, target):
    result = set()
    def dfs(start, remaining, path):
        if remaining == 0:
            result.add(tuple(sorted(path)))
            return
        for i in range(start, len(candidates)):
            if candidates[i] <= remaining:
                path.append(candidates[i])
                dfs(i + 1, remaining - candidates[i], path)
                path.pop()
    dfs(0, target, [])
    return [list(c) for c in result]`,
      steps: [
        {
          title: "Root call: dfs(0, 8, [])",
          body:
            "Instead of enumerating subsets blindly, grow a combination one choice at a time. `remaining` is how much is still needed to reach the target, and `start` is the first index still allowed - taking index `i` continues at `i + 1`, so no candidate is reused.\n\nOnly values `<= remaining` are worth taking: anything bigger overshoots.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "start=0 · remaining=8 · path=[]", state: "active" }],
            },
            { kind: "stack", label: "path", items: [], topLabel: "last picked" },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "remaining", value: "8" },
              ],
            },
          ],
        },
        {
          title: "10 > 8 → skip index 0",
          body:
            "The first candidate is 10, but a value may be taken only while `candidates[i] <= remaining`: `10 <= 8` is false.\n\nNo recursion happens - the loop just moves to the next index.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [10, 1, 2, 7, 6, 1, 5],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "start=0 · remaining=8 · path=[]", state: "active" }],
            },
            {
              kind: "calc",
              left: "10",
              op: "<=",
              right: "8",
              result: "False",
              verdict: "too-big",
              verdictText: "overshoots → skip",
            },
          ],
        },
        {
          title: "Take 1 → remaining 7",
          body:
            "`1 <= 8` is true, so append 1 to the path and recurse with `8 - 1 = 7` and `start = 2`.\n\nThe parent frame waits while the child explores.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=2 · remaining=7 · path=[1]", state: "active" },
                { name: "dfs", args: "start=0 · remaining=8 · path=[]", state: "waiting" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "1", state: "active" }], topLabel: "last picked" },
            { kind: "calc", left: "1", op: "<=", right: "8", result: "True" },
            { kind: "calc", label: "new remaining", left: "8", op: "−", right: "1", result: "7" },
          ],
        },
        {
          title: "Take 2 → remaining 5",
          body:
            "Inside `dfs(2, 7, [1])`: `candidates[2] = 2 <= 7`, so take it.\n\nNew call: `dfs(3, 5, [1, 2])` - three frames deep.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=3 · remaining=5 · path=[1, 2]", state: "active" },
                { name: "dfs", args: "start=2 · remaining=7 · path=[1]", state: "waiting" },
                { name: "dfs", args: "start=0 · remaining=8 · path=[]", state: "waiting" },
              ],
            },
            {
              kind: "stack",
              label: "path",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "last picked",
            },
            { kind: "calc", left: "2", op: "<=", right: "7", result: "True" },
            { kind: "calc", label: "new remaining", left: "7", op: "−", right: "2", result: "5" },
          ],
        },
        {
          title: "Take 5 → remaining 0",
          body:
            "`candidates[3] = 5 <= 5`, so take it: `5 - 5 = 0`.\n\nThe child call has nothing left to find - the base case is next.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=4 · remaining=0 · path=[1, 2, 5]", state: "active" },
                { name: "dfs", args: "start=3 · remaining=5 · path=[1, 2]", state: "waiting" },
                { name: "dfs", args: "start=2 · remaining=7 · path=[1]", state: "waiting" },
                { name: "dfs", args: "start=0 · remaining=8 · path=[]", state: "waiting" },
              ],
            },
            {
              kind: "stack",
              label: "path",
              items: [{ value: "1" }, { value: "2" }, { value: "5", state: "active" }],
              topLabel: "last picked",
            },
            { kind: "calc", left: "5", op: "<=", right: "5", result: "True" },
            { kind: "calc", label: "new remaining", left: "5", op: "−", right: "5", result: "0" },
          ],
        },
        {
          title: "remaining 0 → record (1, 2, 5)",
          body:
            "Base case: `remaining == 0` means the path sums exactly to the target. Sort it, make it a tuple, and add it to the set.\n\nThen return - the caller pops 5 and tries the next values.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=4 · remaining=0 · path=[1, 2, 5]", state: "returning" },
                { name: "dfs", args: "start=3 · remaining=5 · path=[1, 2]", state: "waiting" },
                { name: "dfs", args: "start=2 · remaining=7 · path=[1]", state: "waiting" },
                { name: "dfs", args: "start=0 · remaining=8 · path=[]", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result (set)", entries: [{ key: "(1, 2, 5)", value: "kept", state: "new" }] },
          ],
        },
        {
          title: "Same set again via [2, 1, 5]",
          body:
            "Later the search takes 2 first, then 1, then 5: `2 + 1 + 5 = 8`. The path is `[2, 1, 5]`, but sorted it is `(1, 2, 5)` - already recorded.\n\nBecause the candidates are not sorted, equal multisets are reached in different orders and only deduped at the end.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "2" }, { value: "1" }, { value: "5", state: "active" }],
              topLabel: "last picked",
            },
            { kind: "hash", label: "result (set)", entries: [{ key: "(1, 2, 5)", value: "already there", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "sorted path", value: "(1, 2, 5)" },
                { name: "added?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "4 unique combinations",
          body:
            "The recursion only follows paths whose partial sum stays within the target, so it prunes a lot compared with the masks. But it still reaches `remaining == 0` once per matching subset - 6 times - and the set collapses those to 4.\n\nNext: skip duplicates before recursing, so each combination is built exactly once.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "matching paths", value: "6" },
                { name: "unique", value: "4", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]",
              sub: "O(2ⁿ · n) time · O(n) recursion",
            },
          ],
        },
      ],
    },
    {
      id: "sort-skip-duplicates",
      name: "Sort + skip duplicates",
      tagline: "Sort so equal values sit together, then skip a value if it is a repeat at the same level.",
      time: "O(2ⁿ · n) worst case, much less in practice",
      space: "O(n) recursion + output",
      pseudocode: [
        "candidates.sort()",
        "result = []",
        "def dfs(start, remaining, path):",
        "    if remaining == 0:",
        "        result.append(path[:])",
        "        return",
        "    for i in start .. n-1:",
        "        if candidates[i] > remaining:",
        "            break",
        "        if i > start and candidates[i] == candidates[i - 1]:",
        "            continue",
        "        path.append(candidates[i])",
        "        dfs(i + 1, remaining - candidates[i], path)",
        "        path.pop()",
        "dfs(0, target, [])",
        "return result",
      ],
      code: `def combination_sum2(candidates, target):
    candidates.sort()
    result = []
    def dfs(start, remaining, path):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remaining:
                break
            if i > start and candidates[i] == candidates[i - 1]:
                continue
            path.append(candidates[i])
            dfs(i + 1, remaining - candidates[i], path)
            path.pop()
    dfs(0, target, [])
    return result`,
      steps: [
        {
          title: "Sort first: [1, 1, 2, 5, 6, 7, 10]",
          body:
            "Sorting does two jobs: equal values become neighbors, so duplicates can be detected, and the loop can `break` as soon as a value exceeds the remaining target.\n\nThe DFS itself is the same as before - the difference is entirely in what it refuses to explore.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted candidates",
              values: [1, 1, 2, 5, 6, 7, 10],
              caption: "equal values are now adjacent",
            },
            { kind: "vars", items: [{ name: "target", value: "8" }] },
          ],
        },
        {
          title: "Root: take the first 1",
          body:
            "At `dfs(0, 8, [])`, `candidates[0] = 1 <= 8`, so take it: `remaining = 8 - 1 = 7` and the next start is 1.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=1 · remaining=7 · path=[1]", state: "active" },
                { name: "dfs", args: "start=0 · remaining=8 · path=[]", state: "waiting" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "1", state: "active" }], topLabel: "last picked" },
            { kind: "calc", label: "new remaining", left: "8", op: "−", right: "1", result: "7" },
          ],
        },
        {
          title: "Second 1 allowed: i == start",
          body:
            "Now `dfs(1, 7, [1])` with `candidates[1] = 1`. The duplicate rule is `i > start and candidates[i] == candidates[i - 1]` - here `i == start == 1`, so the left part is false and the value is **not** skipped.\n\nThe first occurrence at each level must be taken; only later repeats are skipped.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "sorted candidates",
              values: [1, 1, 2, 5, 6, 7, 10],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "start", index: 1, tone: "mint" }],
              caption: "i = start = 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=1 · remaining=7 · path=[1]", state: "active" },
                { name: "dfs", args: "start=0 · remaining=8 · path=[]", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: ">", right: "1", result: "False", verdictText: "i > start is false → keep" },
          ],
        },
        {
          title: "Take 2 → remaining 4",
          body:
            "After taking the second 1 the call is `dfs(2, 6, [1, 1])`. There `candidates[2] = 2 <= 6` → take → `dfs(3, 4, [1, 1, 2])`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "sorted candidates",
              values: [1, 1, 2, 5, 6, 7, 10],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "1" }, { value: "2", state: "active" }], topLabel: "last picked" },
            { kind: "calc", label: "new remaining", left: "6", op: "−", right: "2", result: "4" },
          ],
        },
        {
          title: "5 > 4 → break the loop",
          body:
            "At `dfs(3, 4, ...)` the next value is 5: `5 > 4`. Because the array is sorted, every later value is at least 5 too, so `break` abandons the whole loop - not just this index.\n\nUnwind back to `dfs(2, 6, [1, 1])`: it continues with `i = 3`, where 5 is taken but the child `dfs(4, 1, [1, 1, 5])` breaks immediately (6 > 1). Then `i = 4` is next.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted candidates",
              values: [1, 1, 2, 5, 6, 7, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "muted", 5: "muted", 6: "muted" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "<=",
              right: "4",
              result: "False",
              verdict: "too-big",
              verdictText: "and everything after is bigger → break",
            },
          ],
        },
        {
          title: "6 fits exactly → record [1, 1, 6]",
          body:
            "Back in `dfs(2, 6, [1, 1])` at `i = 4`: `candidates[4] = 6 <= 6` → take → `remaining = 0` → the base case appends `[1, 1, 6]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=5 · remaining=0 · path=[1, 1, 6]", state: "active" },
                { name: "dfs", args: "start=2 · remaining=6 · path=[1, 1]", state: "waiting" },
                { name: "dfs", args: "start=1 · remaining=7 · path=[1]", state: "waiting" },
                { name: "dfs", args: "start=0 · remaining=8 · path=[]", state: "waiting" },
              ],
            },
            { kind: "stack", label: "path", items: [{ value: "1" }, { value: "1" }, { value: "6", state: "found" }], topLabel: "last picked" },
            { kind: "hash", label: "result", entries: [{ key: "[1, 1, 6]", value: "recorded", state: "new" }] },
          ],
        },
        {
          title: "Then [1, 2, 5] and [1, 7]",
          body:
            "After unwinding to `dfs(1, 7, [1])`: `i = 2` takes 2, then 5 fits exactly → `[1, 2, 5]`. Later `i = 5` takes 7 → `[1, 7]`.\n\nNo duplicate was ever built on this branch.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted candidates",
              values: [1, 1, 2, 5, 6, 7, 10],
              states: { 1: "visited", 2: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "[1, 1, 6]", value: "recorded" },
                { key: "[1, 2, 5]", value: "recorded", state: "new" },
                { key: "[1, 7]", value: "recorded", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Duplicate at the root → skip",
          body:
            "Back at the root, `i = 1`: `candidates[1] == candidates[0]` and `1 > 0`, so `continue`. The entire subtree under the second 1 is identical to the first one's and is never explored.\n\nThis is what removes duplicates before they are built - no set needed.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "sorted candidates",
              values: [1, 1, 2, 5, 6, 7, 10],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "start", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: ">", right: "0", result: "True" },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "duplicate at this level → continue",
            },
          ],
        },
        {
          title: "Root i = 2 → record [2, 6]",
          body:
            "Taking 2 at the root gives `dfs(3, 6, [2])`, then 6 fits exactly at `i = 4` → `[2, 6]` is recorded. After that every remaining value is too big and the loop breaks.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "start=5 · remaining=0 · path=[2, 6]", state: "active" },
                { name: "dfs", args: "start=3 · remaining=6 · path=[2]", state: "waiting" },
                { name: "dfs", args: "start=0 · remaining=8 · path=[]", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "[2, 6]", value: "recorded", state: "new" }] },
            { kind: "calc", label: "remaining", left: "8", op: "−", right: "2", result: "6" },
            { kind: "calc", label: "remaining", left: "6", op: "−", right: "6", result: "0" },
          ],
        },
        {
          title: "Answer: 4 combinations",
          body:
            "Every unique combination is built exactly once: the sorted order plus the skip rule guarantees it, so no dedupe step is needed.\n\nThe trade-off: worst-case time is still exponential (the output itself can be), but duplicate-heavy inputs prune far more than the unsorted DFS.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "[1, 1, 6]", value: "recorded" },
                { key: "[1, 2, 5]", value: "recorded" },
                { key: "[1, 7]", value: "recorded" },
                { key: "[2, 6]", value: "recorded" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]",
              sub: "each combination built exactly once",
            },
          ],
        },
      ],
    },
  ],
};
